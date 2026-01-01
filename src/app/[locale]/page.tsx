'use client';

import { SpeedInsights } from '@vercel/speed-insights/next';
import theme from './theme';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ApolloProvider } from '@apollo/client';
import {
  adminClient,
  chatClient,
  client as patientClient,
  notificationClient,
  openClient,
  providerClient,
  treatmentClient,
} from '@/lib/api/apolloConfig';

const Home = () => {
  return (
    <ApolloProvider client={openClient}>
      <ApolloProvider client={notificationClient}>
        <ApolloProvider client={adminClient}>
          <ApolloProvider client={providerClient}>
            <ApolloProvider client={treatmentClient}>
              <ApolloProvider client={chatClient}>
                <ApolloProvider client={patientClient}>
                  <MuiThemeProvider theme={theme}>
                    <div>
                      <SpeedInsights />
                    </div>
                  </MuiThemeProvider>
                </ApolloProvider>
              </ApolloProvider>
            </ApolloProvider>
          </ApolloProvider>
        </ApolloProvider>
      </ApolloProvider>
    </ApolloProvider>
  );
};

export default Home;
