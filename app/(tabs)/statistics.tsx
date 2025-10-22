import { Header, Loading, ScreenWrapper } from "@/components";
import { radius, spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { useAuth } from "@/features/auth";
import { StatTypeType, useGetTransactionStats } from "@/features/statistics";
import { TransactionList } from "@/features/transactions";
import { scale, verticalScale } from "@/utils/styling";
import SegmentedControl from "@react-native-segmented-control/segmented-control";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

const statType = ["Last 7 Days", "Last 30 Days", "Last 12 Months"];

const StatisticsScreen = () => {
  const { user } = useAuth();
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const [activeIndex, setActiveIndex] = useState(0);

  const { data, loading, transactions } = useGetTransactionStats(
    user?.id ?? "",
    (statType[activeIndex] as StatTypeType) ?? "Last 7 Days"
  );

  const mappedData = data.map((item) => ({
    value: item.amount,
    label: item.type === "expense" ? item.label : undefined,
    spacing: item.type === "expense" ? 5 : undefined,
    labelWidth: item.type === "expense" ? 40 : undefined,
    labelTextStyle: item.type === "expense" ? { color: "white" } : undefined,
    frontColor: item.type === "expense" ? "#ef4444" : "#a3e635",
  }));

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View>
          <Header title="Statistics" />
        </View>

        <ScrollView
          contentContainerStyle={{
            gap: spacingY._20,
            paddingTop: spacingY._5,
            paddingBottom: verticalScale(100),
          }}
          showsVerticalScrollIndicator={false}
        >
          <SegmentedControl
            values={statType}
            selectedIndex={activeIndex}
            onChange={(event) => {
              setActiveIndex(event.nativeEvent.selectedSegmentIndex);
            }}
            tintColor={colors.neutral200}
            backgroundColor={colors.neutral800}
            appearance="dark"
            activeFontStyle={styles.segmentFontStyle}
            fontStyle={{ ...styles.segmentFontStyle, color: colors.neutral }}
            style={styles.segmentStyle}
          />

          <View style={styles.chartContainer}>
            {mappedData.length > 0 ? (
              <BarChart
                key={activeIndex}
                data={mappedData}
                barWidth={scale(12)}
                spacing={[1, 2].includes(activeIndex) ? scale(25) : scale(16)}
                roundedTop
                roundedBottom
                hideRules
                yAxisThickness={0}
                xAxisThickness={0}
                yAxisLabelPrefix="$"
                yAxisLabelWidth={
                  [1, 2].includes(activeIndex) ? scale(38) : scale(35)
                }
                yAxisTextStyle={{ color: colors.neutral400 }}
                xAxisLabelTextStyle={{
                  color: colors.neutral400,
                  fontSize: verticalScale(12),
                }}
                noOfSections={3}
                minHeight={5}
              />
            ) : (
              <View style={styles.noChart} />
            )}

            {loading && (
              <View style={styles.chartLoadingContainer}>
                <Loading color={colors.neutral} />
              </View>
            )}
          </View>

          <View style={{ marginTop: 12 }}>
            <TransactionList
              data={transactions}
              title="Transactions"
              loading={loading}
              emptyListMessage="No transactions."
            />
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default StatisticsScreen;

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    chartContainer: {
      position: "relative",
      justifyContent: "center",
      alignItems: "center",
    },
    chartLoadingContainer: {
      position: "absolute",
      width: "100%",
      height: "100%",
      borderRadius: radius._12,
      backgroundColor: colors.loadingContainer,
    },
    noChart: {
      backgroundColor: colors.loadingContainer,
      height: verticalScale(210),
    },
    searchIcon: {
      backgroundColor: colors.neutral700,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 100,
      height: verticalScale(35),
      width: verticalScale(35),
      borderCurve: "continuous",
    },
    segmentStyle: {
      height: verticalScale(37),
    },
    segmentFontStyle: {
      fontSize: verticalScale(13),
      fontWeight: "bold",
      color: colors.neutral1000,
    },
    container: {
      paddingHorizontal: spacingX._20,
      paddingVertical: spacingY._5,
      gap: spacingY._10,
    },
  });
