# FinTrack Dashboard

Financial dashboard built with Next.js and styled-components.

## Features

- **Component-Based Architecture** - Reusable, modular components
- **TypeScript Support** - Full type safety throughout
- **Responsive Design** - Works perfectly on all devices
- **Advanced Filtering** - Date range, type, and amount filters
- **Search & Sort** - Interactive table with sorting capabilities
- **Loading States** - Skeleton loaders for better UX
- **Empty States** - Proper handling of no data scenarios
- **Error Handling** - Graceful error recovery with retry functionality

## Architecture

**Clean component structure:**
- `components/ui/` - Reusable UI components (Button, Card, Avatar, etc.)
- `components/dashboard/` - Feature-specific components
- `components/layout/` - Layout components (Sidebar, Header)
- `hooks/` - Custom React hooks for data management
- `types/` - TypeScript type definitions
- `styles/` - Theme and global styles
- `data/` - Mock data and API utilities

## Key Features

### Data Management
- Custom hooks for data fetching and state management
- Comprehensive filtering and sorting capabilities
- Search functionality across all transaction fields
- Loading and error state handling

### User Experience
- Responsive design that works on all screen sizes
- Smooth animations and transitions
- Keyboard navigation support
- Accessible components with proper ARIA labels

### Performance
- Optimized re-renders with useMemo and useCallback
- Efficient component composition
- Minimal bundle size with only essential dependencies

## Dependencies

**Production:**
- `next` - React framework
- `react` & `react-dom` - React library
- `styled-components` - CSS-in-JS styling
- `lucide-react` - Beautiful icons
- `typescript` - Type safety
