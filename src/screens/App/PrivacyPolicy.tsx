import { View, Text, ScrollView, StatusBar } from 'react-native';
import React from 'react';
import LayoutWrapper from '../../components/_layoutWrapper';
import { UnistylesRuntime, useUnistyles } from 'react-native-unistyles';
import RenderHtml from 'react-native-render-html';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/CustomHeader';

const PrivacyPolicy = () => {
  const width = UnistylesRuntime.screen.width;
  const { theme } = useUnistyles();
  const navigation = useNavigation();

  const source = {
    html: `
      <div>
        <h2>Privacy Policy</h2>

        <p>
          At <strong>Consensia</strong>, we value your privacy and are committed to protecting your personal data.
          This Privacy Policy explains how we collect, use, store, and safeguard your information.
        </p>

        <h3>Information We Collect</h3>
        <p>We may collect the following types of information:</p>

        <ul>
          <li>Personal details such as name, email, and contact information</li>
          <li>Usage data related to how you interact with the app</li>
          <li>Device information such as OS version and device model</li>
        </ul>

        <h3>How We Use Your Information</h3>
        <p>Your data may be used to:</p>

        <ul>
          <li>Improve app features and user experience</li>
          <li>Enable secure login and identity verification</li>
          <li>Provide personalized recommendations</li>
          <li>Enhance collaboration and decision-making features</li>
        </ul>

        <h3>Data Security</h3>
        <p>
          We implement advanced security measures to protect your information from unauthorized access,
          modification, or disclosure. Your data is encrypted and safely stored.
        </p>

        <h3>Your Choices & Rights</h3>
        <p>
          You may request to update or delete your personal information at any time.
          You also have the right to withdraw your consent for data processing.
        </p>

        <h3>Contact Us</h3>
        <p>
          If you have any questions about this Privacy Policy, feel free to contact us at:
          <br/><strong>support@consensia.app</strong>
        </p>
      </div>
    `,
  };

  return (
    <LayoutWrapper>
      <StatusBar
        backgroundColor={theme.colors.statusBarColor}
        barStyle="light-content"
      />

      <Header title="Privacy Policy" navigation={navigation} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
        <RenderHtml
          contentWidth={width - 32}
          source={source}
          tagsStyles={{
            div: {
              paddingBottom: 12,
            },
            h2: {
              textAlign: 'center',
              color: '#0E2B60',
              marginBottom: 12,
              fontSize: 22,
              fontWeight: '700',
            },
            h3: {
              marginTop: 16,
              marginBottom: 8,
              color: '#0E2B60',
              fontSize: 18,
              fontWeight: '700',
            },
            p: {
              fontSize: 16,
              color: '#333',
              lineHeight: 22,
              marginBottom: 12,
            },
            strong: {
              fontWeight: '700',
            },
            ul: {
              marginVertical: 10,
              paddingLeft: 20,
            },
            li: {
              fontSize: 16,
              color: '#333',
              marginBottom: 6,
            },
          }}
        />
      </ScrollView>
    </LayoutWrapper>
  );
};

export default PrivacyPolicy;
