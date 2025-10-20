import Header from "@/components/header";
import Loading from "@/components/loading";
import ScreenWrapper from "@/components/screen-wrapper";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { scale, verticalScale } from "@/utils/styling";
import SegmentedControl from "@react-native-segmented-control/segmented-control";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

const StatisticsScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [chartData, setChartData] = useState([
    { value: 50, value2: 60 },
    { value: 80, value2: 60 },
    { value: 90, value2: 60 },
    { value: 70, value2: 60 },
  ]);

  const getWeeklyStats = () => {
    setChartData([
      { value: 50, value2: 60 },
      { value: 80, value2: 60 },
      { value: 90, value2: 60 },
      { value: 70, value2: 60 },
    ]);
  };

  const getMonthlyStats = () => {
    setChartData([
      { value: 50, value2: 60 },
      { value: 80, value2: 60 },
      { value: 90, value2: 60 },
      { value: 70, value2: 60 },
    ]);
  };

  const getYearlyStats = () => {
    setChartData([
      { value: 50, value2: 60 },
      { value: 80, value2: 60 },
      { value: 90, value2: 60 },
      { value: 70, value2: 60 },
    ]);
  };

  useEffect(() => {
    if (activeIndex === 0) {
      getWeeklyStats();
    } else if (activeIndex === 1) {
      getMonthlyStats();
    } else {
      getYearlyStats();
    }
  }, [activeIndex]);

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
            values={["Weekly", "Monthly", "Yearly"]}
            selectedIndex={activeIndex}
            onChange={(event) => {
              setActiveIndex(event.nativeEvent.selectedSegmentIndex);
            }}
            tintColor={colors.neutral200}
            backgroundColor={colors.neutral800}
            appearance="dark"
            activeFontStyle={styles.segmentFontStyle}
            fontStyle={{ ...styles.segmentFontStyle, color: colors.white }}
            style={styles.segmentStyle}
          />

          <View style={styles.chartContainer}>
            {chartData.length > 0 ? (
              <BarChart
                data={chartData}
                barWidth={scale(12)}
                spacing={[1, 2].includes(activeIndex) ? scale(25) : scale(16)}
                roundedTop
                roundedBottom
                hideRules
                yAxisLabelPrefix="$"
                yAxisThickness={0}
                xAxisThickness={0}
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

            {isLoading && (
              <View style={styles.chartLoadingContainer}>
                <Loading color={colors.white} />
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default StatisticsScreen;

const styles = StyleSheet.create({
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
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  noChart: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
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
    color: colors.black,
  },
  container: {
    paddingHorizontal: spacingX._20,
    paddingVertical: spacingY._5,
    gap: spacingY._10,
  },
});
