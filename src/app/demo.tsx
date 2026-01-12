import { Button, Card, Input, Text } from '@/src/components/ui';
import { useForm } from '@/src/hooks/useForm';
import { useAuthStore } from '@/src/store/auth';
import { validationUtils } from '@/src/utils';
import React from 'react';
import { Alert, ScrollView, View } from 'react-native';

interface LoginForm {
  email: string;
  password: string;
}

export default function DemoScreen() {
  const { login, user, isAuthenticated } = useAuthStore();
  
  const form = useForm<LoginForm>({
    initialValues: {
      email: '',
      password: '',
    },
    validate: (values) => {
      const errors: Record<string, string> = {};
      
      if (!validationUtils.isRequired(values.email)) {
        errors.email = 'Email is required';
      } else if (!validationUtils.isValidEmail(values.email)) {
        errors.email = 'Invalid email format';
      }
      
      if (!validationUtils.isRequired(values.password)) {
        errors.password = 'Password is required';
      } else if (!validationUtils.minLength(values.password, 6)) {
        errors.password = 'Password must be at least 6 characters';
      }
      
      return errors;
    },
    onSubmit: async (values) => {
      // Simulate login
      login(
        { id: '1', email: values.email, name: 'Demo User' },
        'demo-token'
      );
      Alert.alert('Success', 'Login successful!');
    },
  });

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4 space-y-6">
        <Text variant="h1" weight="bold" align="center" className="mb-6">
          BaseExpo Demo
        </Text>
        
        {/* Authentication Demo */}
        <Card>
          <Text variant="h3" weight="semibold" className="mb-4">
            Authentication Demo
          </Text>
          
          {isAuthenticated ? (
            <View className="space-y-3">
              <Text>Welcome back, {user?.name}!</Text>
              <Button
                title="Logout"
                variant="outline"
                onPress={() => useAuthStore.getState().logout()}
              />
            </View>
          ) : (
            <View className="space-y-4">
              <Input
                {...form.getFieldProps('email')}
                label="Email"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <Input
                {...form.getFieldProps('password')}
                label="Password"
                placeholder="Enter your password"
                secureTextEntry
              />
              
              <Button
                title="Login"
                variant="primary"
                loading={form.isSubmitting}
                onPress={form.handleSubmit}
                fullWidth
              />
            </View>
          )}
        </Card>

        {/* UI Components Demo */}
        <Card variant="outlined">
          <Text variant="h3" weight="semibold" className="mb-4">
            UI Components
          </Text>
          
          <View className="space-y-4">
            {/* Buttons */}
            <View className="space-y-2">
              <Text variant="h5" weight="medium">Buttons</Text>
              <View className="flex-row space-x-2">
                <Button title="Primary" variant="primary" />
                <Button title="Secondary" variant="secondary" />
              </View>
              <View className="flex-row space-x-2">
                <Button title="Outline" variant="outline" />
                <Button title="Ghost" variant="ghost" />
              </View>
            </View>

            {/* Text Variants */}
            <View className="space-y-2">
              <Text variant="h5" weight="medium">Typography</Text>
              <Text variant="h6" weight="semibold">Heading 6</Text>
              <Text variant="body1">Body text with normal weight</Text>
              <Text variant="body2" color="muted">Small muted text</Text>
              <Text variant="caption" color="primary">Primary caption</Text>
            </View>

            {/* Input Variants */}
            <View className="space-y-2">
              <Text variant="h5" weight="medium">Inputs</Text>
              <Input
                placeholder="Default input"
                variant="default"
              />
              <Input
                placeholder="Filled input"
                variant="filled"
              />
              <Input
                placeholder="Underlined input"
                variant="underlined"
              />
            </View>
          </View>
        </Card>

        {/* Features List */}
        <Card>
          <Text variant="h3" weight="semibold" className="mb-4">
            Features Included
          </Text>
          <View className="space-y-2">
            <Text>✅ Modular Architecture</Text>
            <Text>✅ TanStack Query for API management</Text>
            <Text>✅ Zustand for state management</Text>
            <Text>✅ NativeWind for styling</Text>
            <Text>✅ Custom UI Components</Text>
            <Text>✅ Form validation with useForm hook</Text>
            <Text>✅ Day.js for date handling</Text>
            <Text>✅ ESLint + Prettier setup</Text>
            <Text>✅ TypeScript configuration</Text>
            <Text>✅ Utility functions</Text>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}