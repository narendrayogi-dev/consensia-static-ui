import { View, Text, ScrollView, StatusBar } from 'react-native';
import React from 'react';
import LayoutWrapper from '../../components/_layoutWrapper';
import { UnistylesRuntime, useUnistyles } from 'react-native-unistyles';
import RenderHtml from 'react-native-render-html';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/CustomHeader';

const About = () => {
  const width = UnistylesRuntime.screen.width;
  const { theme } = useUnistyles();
  const navigation = useNavigation();

  const source = {
    html: `
      <div>

        <p>
          <strong>Consensia</strong> is built with one mission:<br/>
          <strong>to simplify collaborative decision-making with clarity, transparency, and confidence.</strong>
        </p>

        <p>
          In today’s fast-moving world, individuals, teams, and organizations often struggle to make aligned decisions.
          Information gets scattered, communication becomes messy, and it becomes difficult to track inputs from everyone involved.
        </p>

        <p>
          Consensia solves this by offering a smart, intuitive system where users can:
        </p>

        <ul>
          <li>Collect opinions and feedback in one place</li>
          <li>Track agreement levels and insights</li>
          <li>Make faster, more informed decisions</li>
          <li>Maintain transparency across groups</li>
          <li>Build trust with data-backed outcomes</li>
        </ul>

        <p>
          Whether you're a business team finalizing a strategy, a community group making internal decisions,
          or individuals collaborating on personal projects—<strong>Consensia ensures that every voice is heard and every decision is clear.</strong>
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

      <Header title="About" navigation={navigation} />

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

export default About;
