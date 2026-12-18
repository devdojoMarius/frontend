import './App.css';
import 'devicon/devicon.min.css';
import { ReactNode } from 'react';
import { AppRouter } from './router';
import { CssBaseline } from '@mui/material';
import { ApolloProvider } from '@apollo/client';
import { graphClient } from './client';
import { UserProvider } from './context/UserProvider';
import { SnackbarProvider } from './components/Snackbar';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthProvider';
import AppBootstrapPage from './page/AppBootstrapPage';
import { WebSocketProvider } from './client/websocket/WebSocketProvider';

export default function App(): ReactNode {
  return (
    <ApolloProvider client={graphClient}>
      <AuthProvider>
        <UserProvider>
          <SnackbarProvider>
            <WebSocketProvider>
              <ThemeProvider>
                <CssBaseline />
                <AppBootstrapPage>
                  <AppRouter />
                </AppBootstrapPage>
              </ThemeProvider>
            </WebSocketProvider>
          </SnackbarProvider>
        </UserProvider>
      </AuthProvider>
    </ApolloProvider>
  );
}
