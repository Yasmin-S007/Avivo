import {
    Box,
    VStack,
    Heading,
    Text,
    HStack,
    Badge,
    IconButton,
    Icon,
    Divider
} from '@chakra-ui/react';
import { FiTrash2, FiMapPin, FiBriefcase, FiUser } from 'react-icons/fi';

const UserCard = ({ user, onDelete }) => {
    return (
        <Box
            bg="white"
            p={6}
            borderRadius="xl"
            boxShadow="md"
            border="1px solid"
            borderColor="gray.100"
            position="relative"
            transition="all 0.3s"
            _hover={{ transform: 'translateY(-4px)', boxShadow: 'xl', borderColor: 'blue.200' }}
        >
            <IconButton
                aria-label="Delete user"
                icon={<FiTrash2 />}
                colorScheme="red"
                variant="ghost"
                position="absolute"
                top={4}
                right={4}
                onClick={() => onDelete(user.id)}
                size="sm"
                _hover={{ bg: 'red.50' }}
            />

            <VStack align="start" spacing={3}>
                <HStack>
                    <Icon as={FiUser} color="blue.500" boxSize={5} />
                    <Heading size="md" noOfLines={1} color="gray.700">
                        {user.first_name} {user.last_name}
                    </Heading>
                </HStack>

                <Divider borderColor="gray.100" />

                <VStack align="start" spacing={2} w="full">
                    <HStack>
                        <Icon as={FiBriefcase} color="gray.400" />
                        <Text fontSize="sm" fontWeight="bold" color="gray.600">
                            {user.company_name}
                        </Text>
                    </HStack>
                    
                    <Badge colorScheme="blue" borderRadius="full" px={2} variant="subtle">
                        {user.role}
                    </Badge>

                    <HStack>
                        <Icon as={FiMapPin} color="gray.400" />
                        <Text fontSize="sm" color="gray.500">
                            {user.country}
                        </Text>
                    </HStack>
                </VStack>
            </VStack>
        </Box>
    );
};

export default UserCard;
