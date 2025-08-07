# Interactive Dashboard & Bitcoin Transactions

A React application with interactive dashboard and real-time Bitcoin transaction monitoring.

## Features

- **Interactive Dashboard**: Draggable and resizable blocks with grid snapping
- **Real-time Transactions**: WebSocket integration with Blockchain.info API
- **Lazy Loading**: Components load only when needed
- **Responsive Design**: Works on desktop and mobile devices
- **State Persistence**: Local storage for dashboard configuration
- **Modern Architecture**: Modular, scalable, and maintainable code

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard/      # Dashboard related components
│   ├── Transactions/   # Transaction monitoring components
│   ├── UI/            # Reusable UI components
│   └── index.js       # Component exports
├── hooks/             # Custom React hooks
├── services/          # External service integrations
├── utils/             # Utility functions
├── constants/         # Application constants
├── types/             # Type definitions
└── styles/            # Global styles
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build for production

```bash
npm run build
```

## Preview build

```bash
npm run preview
```

## Linting

```bash
npm run lint
```

## Deployment

### Netlify

This project is configured for deployment on Netlify with the following files:

- `public/_redirects`: Handles SPA routing
- `netlify.toml`: Build configuration
- `_redirects`: Alternative redirect file in root

To deploy:

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Ensure `_redirects` file is copied to `dist` folder
5. Deploy!

**Troubleshooting:**
- If 404 errors persist, check that `_redirects` file is in the `dist` folder
- Verify build settings in Netlify dashboard
- Check build logs for any errors

### Other Platforms

For other platforms, ensure you have proper SPA routing configuration:

- **Vercel**: Automatic SPA support
- **GitHub Pages**: Add `basename` to Router
- **Firebase Hosting**: Add `rewrites` in `firebase.json`

## Section Documentation

### 1. Interactive Dashboard (`/`)

#### **Functionality:**
- Draggable blocks with grid snapping (10px increments)
- Resizable blocks from all edges and corners
- Block selection with z-index management
- Block deletion with visual feedback
- State persistence in localStorage
- Reset to default configuration

#### **Used Libraries/Resources:**
- **React 19**: Latest React with concurrent features and improved performance
- **React Hooks**: useState, useEffect, useRef for state management
- **Custom Hooks**: useLocalStorage for persistent state
- **CSS Grid & Flexbox**: For responsive layout and positioning
- **CSS Transitions**: Smooth animations and visual feedback

#### **Algorithms & Data Structures:**

**Grid Snapping Algorithm:**
```javascript
const snapToGrid = (value) => {
  return Math.round(value / GRID_SIZE) * GRID_SIZE;
};
```
- **Choice**: Simple mathematical rounding for predictable positioning
- **Benefits**: Consistent alignment, easy to understand and maintain
- **Performance**: O(1) time complexity

**Block State Management:**
```javascript
const [blocks, setBlocks] = useLocalStorage(STORAGE_KEYS.DASHBOARD_BLOCKS, defaultBlocks);
```
- **Data Structure**: Array of block objects with coordinates and dimensions
- **Choice**: Array for easy iteration and React rendering optimization
- **Benefits**: Simple CRUD operations, predictable re-renders

**Z-Index Management:**
```javascript
setBlocks(prev => prev.map(block => ({
  ...block,
  zIndex: block.id === id ? 10 : 1
})));
```
- **Algorithm**: Map operation with conditional z-index assignment
- **Choice**: Functional approach for immutability and React optimization
- **Benefits**: Prevents z-index conflicts, maintains visual hierarchy

**Resize Calculation:**
```javascript
const deltaX = e.clientX - resizeStart.mouseStartX;
newWidth = snapToGrid(resizeStart.width + deltaX);
```
- **Algorithm**: Delta-based calculation from initial mouse position
- **Choice**: Relative positioning prevents "jumping" during resize
- **Benefits**: Smooth resize experience, accurate positioning

#### **Code Extensibility:**
- **Modular Components**: Each block is a separate component
- **Custom Hooks**: Reusable logic for localStorage and state management
- **Constants**: Centralized configuration for easy modification
- **Type Definitions**: Clear interfaces for data structures
- **Utility Functions**: Pure functions for calculations and formatting

### 2. Bitcoin Transactions (`/transactions`)

#### **Functionality:**
- Real-time WebSocket connection to Blockchain.info API
- Live transaction monitoring with automatic updates
- Transaction list with detailed information
- Total amount calculation and display
- Connection status management
- Transaction history with reset capability

#### **Used Libraries/Resources:**
- **WebSocket API**: Native browser WebSocket for real-time communication
- **Blockchain.info WebSocket**: Official API for Bitcoin transaction data
- **Custom WebSocket Service**: Encapsulated WebSocket management
- **Custom Hooks**: useWebSocket for connection state management
- **React Router DOM**: Client-side routing and lazy loading

#### **Algorithms & Data Structures:**

**WebSocket Connection Management:**
```javascript
class WebSocketService {
  connect(onMessage, onError, onClose) {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(WEBSOCKET_URL);
      // Event handling and connection management
    });
  }
}
```
- **Algorithm**: Promise-based connection with event delegation
- **Choice**: Class-based service for stateful connection management
- **Benefits**: Reusable, testable, error handling

**Transaction Processing:**
```javascript
const transaction = {
  id: data.x.hash,
  time: formatTime(data.x.time),
  amount: satoshiToBtc(calculateTransactionAmount(data.x.out)),
  inputs: data.x.inputs.length,
  outputs: data.x.out.length
};
```
- **Data Structure**: Transaction object with calculated fields
- **Algorithm**: Data transformation and calculation pipeline
- **Choice**: Functional transformation for data consistency
- **Benefits**: Type safety, easy testing, clear data flow

**Amount Calculation:**
```javascript
const calculateTransactionAmount = (outputs) => {
  return outputs.reduce((sum, output) => sum + output.value, 0);
};
```
- **Algorithm**: Array reduction for sum calculation
- **Choice**: Functional programming approach
- **Benefits**: Immutable, predictable, easy to test

**Transaction List Management:**
```javascript
setTransactions(prev => [transaction, ...prev.slice(0, MAX_TRANSACTIONS - 1)]);
```
- **Algorithm**: Immutable array update with size limit
- **Choice**: Functional update with slice for performance
- **Benefits**: Prevents memory leaks, maintains performance

#### **Code Extensibility:**
- **Service Layer**: WebSocket logic separated from UI
- **Custom Hooks**: Reusable WebSocket state management
- **Error Handling**: Comprehensive error management and recovery
- **Configuration**: Centralized constants for easy modification
- **Type Safety**: Clear interfaces for API responses

## Technologies Used

### **Core Technologies:**
- **React 19**: Latest React with concurrent features
- **Vite**: Fast build tool and development server
- **React Router DOM**: Client-side routing with lazy loading

### **State Management:**
- **React Hooks**: Built-in state management
- **Custom Hooks**: useLocalStorage, useWebSocket
- **LocalStorage**: Persistent state for dashboard configuration

### **Styling:**
- **CSS3**: Modern CSS with Grid, Flexbox, and Transitions
- **CSS Modules**: Scoped styling for components
- **Responsive Design**: Mobile-first approach

### **External APIs:**
- **Blockchain.info WebSocket**: Real-time Bitcoin transaction data
- **WebSocket API**: Native browser WebSocket implementation

### **Development Tools:**
- **ESLint**: Code quality and consistency
- **Vite**: Fast development and build process
- **React DevTools**: Development and debugging

## Performance Optimizations

### **Lazy Loading:**
- Components load only when needed
- Reduces initial bundle size
- Improves first load performance

### **State Management:**
- Efficient state updates with React hooks
- Immutable state updates for predictable rendering
- LocalStorage persistence without blocking UI

### **WebSocket Optimization:**
- Single connection per session
- Automatic reconnection handling
- Memory management with transaction limits

### **Rendering Optimization:**
- Efficient list rendering with keys
- CSS transforms for smooth animations

## Code Quality & Maintainability

### **Architecture Principles:**
- **Separation of Concerns**: UI, logic, and data separated
- **Single Responsibility**: Each component has one purpose
- **DRY Principle**: Reusable utilities and hooks
- **Modularity**: Independent, testable modules

### **Code Organization:**
- **Feature-based Structure**: Components grouped by feature
- **Shared Utilities**: Common functions in utils folder
- **Type Definitions**: Clear interfaces for data structures
- **Constants**: Centralized configuration

### **Testing Strategy:**
- **Unit Tests**: Utility functions and hooks
- **Integration Tests**: Component interactions
- **E2E Tests**: User workflows and scenarios

## Future Enhancements

### **Potential Improvements:**
- **TypeScript**: Add type safety
- **State Management**: Redux or Zustand for complex state
- **Testing**: Jest and React Testing Library
- **PWA**: Progressive Web App features
- **Real-time Collaboration**: Multi-user dashboard editing
- **Advanced Analytics**: Transaction analysis and charts
- **Mobile App**: React Native version

### **Scalability Considerations:**
- **Micro-frontends**: Independent deployment of sections
- **API Gateway**: Centralized API management
- **Caching Strategy**: Redis for performance optimization
- **Database**: Persistent storage for user configurations
- **Authentication**: User accounts and permissions
