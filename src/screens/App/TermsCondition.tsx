import { View, Text, ScrollView, StatusBar } from 'react-native';
import React from 'react';
import LayoutWrapper from '../../components/_layoutWrapper';
import { UnistylesRuntime, useUnistyles } from 'react-native-unistyles';
import RenderHtml from 'react-native-render-html';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/CustomHeader';

const TermsConditions = () => {
  const width = UnistylesRuntime.screen.width;
  const { theme } = useUnistyles();
  const navigation = useNavigation();

  const source = {
    html: `
      <div>
        <h2>Terms & Conditions</h2>

        <p>
          Welcome to <strong>Consensia</strong>. By using our application, you agree to comply with
          and be bound by the following Terms and Conditions. Please read them carefully.
        </p>

        <h3>1. Acceptance of Terms</h3>
        <p>
          By accessing or using the Consensia app, you acknowledge that you have read, understood, and agree
          to be bound by these Terms & Conditions.
        </p>

        <h3>2. User Responsibilities</h3>
        <p>
          You agree to use the app responsibly and not engage in activities that may:
        </p>

        <ul>
          <li>Disrupt the platform's functionality</li>
          <li>Compromise other users' privacy or security</li>
          <li>Violate applicable laws or regulations</li>
        </ul>

        <h3>3. Data Usage</h3>
        <p>
          Your data may be used to enhance app features, improve decision-making tools, and provide you
          with a better experience. For details, refer to our <strong>Privacy Policy</strong>.
        </p>

        <h3>4. Intellectual Property</h3>
        <p>
          All content, branding, design elements, and functionality within the app are the intellectual
          property of Consensia and cannot be copied or reproduced without permission.
        </p>

        <h3>5. Limitations of Liability</h3>
        <p>
          Consensia is not responsible for any loss or damage arising from:
        </p>

        <ul>
          <li>Incorrect information entered by users</li>
          <li>Decisions made using the app's data or insights</li>
          <li>Unauthorized access caused by user negligence</li>
        </ul>

        <h3>6. Termination</h3>
        <p>
          We reserve the right to suspend or terminate your access to the app if you violate these terms
          or engage in harmful behavior.
        </p>

        <h3>7. Updates to Terms</h3>
        <p>
          We may update these Terms & Conditions periodically. Continued use of the app signifies acceptance
          of the updated terms.
        </p>

        <h3>8. Contact Us</h3>
        <p>
          For questions or clarifications regarding these Terms & Conditions, please reach out to:<br/>
          <strong>support@consensia.app</strong>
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

      <Header title="Terms & Conditions" navigation={navigation} />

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

export default TermsConditions;
