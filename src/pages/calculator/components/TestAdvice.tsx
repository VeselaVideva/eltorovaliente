import { memo } from "react";

import { Box, List, Paper, Text, Title } from "@mantine/core";

import { usefulTests } from "../genetics";
import { adviceText, MAX_TESTS } from "../parents";
import type { TestAdviceProps } from "../types";

/** Says which DNA tests would make the prediction for this litter more certain. */
export const TestAdvice = memo(function TestAdvice({ sire, dam }: TestAdviceProps) {
  const tests = usefulTests(sire, dam).slice(0, MAX_TESTS);
  if (!tests.length) return null;
  return (
    <Paper withBorder radius="md" p="md">
      <Title order={3} fz="md" mb="xs">Which DNA tests would help most?</Title>
      <List spacing="xs" size="sm" listStyleType="none" styles={{ itemWrapper: { display: "block" } }}>
        {tests.map(test => {
          const { advice, results } = adviceText(test);
          return (
            <List.Item key={test.parent + test.locus}>
              <Box>
                <Text size="sm" fw={500}>{advice}</Text>
                <Text size="sm" color="dimmed">{results}</Text>
              </Box>
            </List.Item>
          );
        })}
      </List>
    </Paper>
  );
});
