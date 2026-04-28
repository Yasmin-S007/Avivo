import { Box, Flex, Heading, Text } from '@chakra-ui/react';

const Header = () => {
    return (
        <Box
            as="header"
            position="sticky"
            top="0"
            zIndex="10"
            bg="white"
            borderBottom="1px"
            borderColor="gray.200"
            py={4}
            px={8}
            boxShadow="sm"
        >
            <Flex align="center" justify="space-between" maxW="1200px" mx="auto">
                <Box>
                    <Heading size="lg" color="blue.600">
                        UserHub
                    </Heading>
                    <Text fontSize="sm" color="gray.500">
                        Manage your team efficiently
                    </Text>
                </Box>
            </Flex>
        </Box>
    );
};

export default Header;
