import { useState } from "react";
import { Box, Button, Text } from "grommet";
import { FormDown, FormNext } from "grommet-icons";

export default function CollapsiblePanel({
  title,
  children,
  defaultOpen = true,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Box className="panel" margin={{ top: "5px" }}>
      <Button
        plain
        onClick={() => setIsOpen(previous => !previous)}
        aria-expanded={isOpen}
        aria-label={`${isOpen ? "Collapse" : "Expand"} ${title}`}
      >
        <Box
          direction="row"
          align="center"
          justify="between"
          margin="10px"
        >
          <Text size="18px" weight="bold">
            {title}
          </Text>

          {isOpen ? <FormDown size="20px" /> : <FormNext size="20px" />}
        </Box>
      </Button>

      {isOpen && children}
    </Box>
  );
}