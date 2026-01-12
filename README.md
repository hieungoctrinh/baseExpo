# BaseExpo - React Native Expo Template

Một template Expo React Native được cấu hình sẵn với kiến trúc modular và các công cụ phát triển hiện đại.

## 🚀 Features

- **Modular Architecture**: Cấu trúc thư mục rõ ràng, dễ bảo trì
- **TanStack Query**: Quản lý API calls và caching
- **Zustand**: State management đơn giản và hiệu quả
- **NativeWind**: Tailwind CSS cho React Native
- **Custom UI Components**: Button, Input, Text, Card components
- **Day.js**: Thư viện xử lý ngày tháng nhẹ
- **TypeScript**: Type safety
- **ESLint + Prettier**: Code formatting và linting
- **Commitlint**: Conventional commits
- **Husky**: Git hooks

## 📁 Project Structure

```
src/
├── api/              # API calls và React Query hooks
├── components/       # Reusable components
│   └── ui/          # Custom UI components
├── config/          # App configuration
├── constants/       # App constants
├── hooks/           # Custom hooks
├── providers/       # Context providers
├── services/        # Business logic services
├── store/           # Zustand stores
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## 🛠 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## 📱 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## 🎨 Custom Components

### Button
```tsx
import { Button } from '@/src/components/ui';

<Button
  title="Click me"
  variant="primary"
  size="md"
  onPress={() => console.log('Pressed')}
/>
```

### Input
```tsx
import { Input } from '@/src/components/ui';

<Input
  label="Email"
  placeholder="Enter email"
  leftIcon={<Icon name="email" />}
/>
```

### Text
```tsx
import { Text } from '@/src/components/ui';

<Text variant="h1" weight="bold" color="primary">
  Hello World
</Text>
```

## 🔧 Configuration

### API Configuration
Edit `src/config/api.ts` to configure your API base URL and interceptors.

### State Management
Use Zustand stores in `src/store/` for global state management.

### Styling
Use NativeWind classes for styling. Configure Tailwind in `tailwind.config.js`.

## 📚 Usage Examples

### API Calls with TanStack Query
```tsx
import { useLogin } from '@/src/api/auth';

const LoginScreen = () => {
  const loginMutation = useLogin();
  
  const handleLogin = () => {
    loginMutation.mutate({
      email: 'user@example.com',
      password: 'password'
    });
  };
};
```

### State Management with Zustand
```tsx
import { useAuthStore } from '@/src/store/auth';

const Profile = () => {
  const { user, logout } = useAuthStore();
  
  return (
    <View>
      <Text>Welcome {user?.name}</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
};
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.