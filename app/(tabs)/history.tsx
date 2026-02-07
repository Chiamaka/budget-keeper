import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Button, ScrollView, Text, Theme, XStack, YStack } from 'tamagui';

const months = [
  { month: 'October 2023', income: 5200 },
  { month: 'September 2023', income: 4850 },
  { month: 'August 2023', income: 5100 },
  { month: 'July 2023', income: 5000 },
  { month: 'June 2023', income: 5350 },
  { month: 'May 2023', income: 4900 },
];

export default function HistoryTab() {
  return (
    <Theme name="dark">
      <YStack flex={1} bg="#112116">
        {/* Header */}
        <XStack style={styles.header}>
          <Button chromeless>
            <Ionicons name="chevron-back" size={28} color="#ffffff" />
          </Button>
          <Text style={styles.headerTitle}>Budget History</Text>
          <Button chromeless>
            <Ionicons name="menu" size={28} color="#00ff80" />
          </Button>
        </XStack>
        <ScrollView
          flex={1}
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Average Allocation Card */}
          <YStack style={styles.cardContainer}>
            <YStack style={styles.allocationCard}>
              <Text style={styles.cardLabel}>AVERAGE MONTHLY ALLOCATION</Text>
              <Text style={styles.cardAmount}>$5,050.00</Text>
              <XStack style={styles.trendRow}>
                <MaterialCommunityIcons
                  name="trending-up"
                  size={20}
                  color="#00ff80"
                />
                <Text style={styles.trendText}>+4.2% from last year</Text>
              </XStack>
            </YStack>
          </YStack>

          {/* Past Months */}
          <YStack style={styles.sectionTitle}>
            <Text style={styles.sectionTitleText}>Past Months</Text>
          </YStack>

          <YStack style={styles.monthsList}>
            {months.map(({ month, income }) => (
              <TouchableOpacity
                key={month}
                activeOpacity={0.7}
                onPress={() => console.log(`Pressed ${month}`)}
              >
                <XStack style={styles.monthCard}>
                  <XStack style={styles.monthContent}>
                    {/* Calendar icon */}
                    <YStack style={styles.iconContainer}>
                      <MaterialCommunityIcons
                        name="calendar-month"
                        size={28}
                        color="#15e65e"
                      />
                    </YStack>
                    <YStack>
                      <Text style={styles.monthName}>{month}</Text>
                      <Text style={styles.monthIncome}>
                        Total Income:{' '}
                        <Text style={styles.monthIncomeValue}>
                          $
                          {income.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                          })}
                        </Text>
                      </Text>
                    </YStack>
                  </XStack>
                  <Ionicons name="chevron-forward" size={24} color="#94a2b8" />
                </XStack>
              </TouchableOpacity>
            ))}
          </YStack>
        </ScrollView>
      </YStack>
    </Theme>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cardContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  allocationCard: {
    backgroundColor: '#143c23',
    borderRadius: 32,
    padding: 24,
    borderWidth: 1,
    borderColor: '#1a4a2e',
    gap: 8,
  },
  cardLabel: {
    color: '#00ff80',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
  cardAmount: {
    color: '#ffffff',
    fontSize: 42,
    fontWeight: 'bold',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trendText: {
    color: '#00ff80',
    fontSize: 16,
  },
  sectionTitle: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitleText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  scrollView: {
    paddingHorizontal: 16,
  },
  monthsList: {
    gap: 8,
  },
  monthCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#101d1e',
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    width: '100%',
    borderColor: '#1e283a',
    borderWidth: 1,
  },
  monthContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    backgroundColor: '#123125',
    borderRadius: 50,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  monthIncome: {
    fontSize: 14,
    color: '#909fb4',
    marginTop: 2,
  },
  monthIncomeValue: {
    color: '#00ff80',
    fontWeight: '600',
  },
});
