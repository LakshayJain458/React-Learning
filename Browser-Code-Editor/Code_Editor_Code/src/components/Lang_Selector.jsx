import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuGroup,
  Button,
  Portal,
  Box,
  Icon,
  Text
} from "@chakra-ui/react";
import { ChevronDownIcon, CheckIcon } from "@chakra-ui/icons";
import { LANGUAGE_VERSIONS } from "../Languages";

function Lang_Selector({ language, onSelect }) {
  return (
    <Box ml={2} mb={4}>
      <Text
        mb={2}
        fontSize="lg"
        fontWeight="bold"
        color="white"
        textAlign="left"
      >
        Language :
      </Text>

      <Menu isLazy>
        <MenuButton
          as={Button}
          mb={2}
          px={4}
          py={2}
          fontWeight="bold"
          border="1.5px solid"
          borderColor="blue.400"
          variant="outline"
          _hover={{
            bgGradient: "linear(to-r, blue.500, blue.600)",
            color: "white",
            transform: "scale(1.02)",
          }}
          _active={{ transform: "scale(0.98)", bg: "blue.700" }}
          transition="all 0.2s ease-in-out"
          bg="gray.800"
          color="white"
          rounded="md"
          rightIcon={<ChevronDownIcon />}
        >
          {language} ({LANGUAGE_VERSIONS[language]})
        </MenuButton>
        <Portal>
          <MenuList
            bg="gray.800"
            color="white"
            border="1px solid"
            borderColor="gray.700"
            shadow="2xl"
            rounded="lg"
            py={2}
          >
            <MenuGroup>
              {Object.keys(LANGUAGE_VERSIONS).map((lang) => (
                <MenuItem
                  key={lang}
                  onClick={() => onSelect(lang)}
                  bg={lang === language ? "blue.700" : "transparent"}
                  _hover={{
                    bgGradient: "linear(to-r, blue.600, blue.700)",
                    pl: 6,
                  }}
                  transition="all 0.2s ease"
                  py={2}
                  rounded="md"
                >
                  <Box flex="1">
                    {lang}{" "}
                    <span style={{ opacity: 0.6 }}>
                      ({LANGUAGE_VERSIONS[lang]})
                    </span>
                  </Box>
                  {lang === language && (
                    <Icon as={CheckIcon} color="blue.300" ml={2} />
                  )}
                </MenuItem>
              ))}
            </MenuGroup>
          </MenuList>
        </Portal>
      </Menu>
    </Box>
  );
}

export default Lang_Selector;
