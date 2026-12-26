import { Box, Tooltip } from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";

import type { StandardWarningProps } from "../types";

/** Small icon for coats that the breed standard does not encourage. */
export function StandardWarning({ note }: StandardWarningProps) {
  return (
    <Tooltip label={note} fz="0.75rem" withArrow events={{ hover: true, focus: true, touch: true }}>
      <Box role="img" aria-label={note} lh={0} sx={theme => ({ color: theme.colors.orange[6] })}>
        <IconAlertTriangle size="1.1rem" />
      </Box>
    </Tooltip>
  );
}
