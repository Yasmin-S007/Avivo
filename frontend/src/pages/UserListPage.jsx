import { useState, useEffect, useCallback } from 'react';
import {
    VStack,
    Container,
    SimpleGrid,
    Button,
    useToast,
    Spinner,
    Center,
    Heading,
    Text,
    Stack,
    Box,
    Flex,
    Icon,
    Alert,
    AlertIcon,
    AlertTitle,
    AlertDescription,
} from '@chakra-ui/react';
import { FiRefreshCw, FiPlus } from 'react-icons/fi';
import { fetchUsers } from '../services/api';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';

const UserListPage = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const toast = useToast();

    const loadUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchUsers();
            setUsers(data);
        } catch (err) {
            console.error(err);
            setError('Failed to load users. Please make sure the backend is running.');
            toast({
                title: 'Error',
                description: 'Could not fetch users from the API.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    const handleDelete = (id) => {
        setUsers(users.filter(user => user.id !== id));
        toast({
            title: 'User removed',
            description: 'User has been removed from local state.',
            status: 'info',
            duration: 3000,
            isClosable: true,
        });
    };

    const handleAddUser = () => {
        const newUser = {
            id: Date.now(), // Local unique ID
            first_name: 'John',
            last_name: 'Doe',
            company_name: 'Static Mock Co.',
            role: 'Software Engineer',
            country: 'USA'
        };
        setUsers([newUser, ...users]);
        toast({
            title: 'Mock user added',
            description: 'Added a static mock user to the list.',
            status: 'success',
            duration: 3000,
            isClosable: true,
        });
    };

    const filteredUsers = users.filter(user => {
        const search = searchTerm.toLowerCase();
        return (
            user.first_name.toLowerCase().includes(search) ||
            user.last_name.toLowerCase().includes(search) ||
            user.company_name.toLowerCase().includes(search) ||
            user.role.toLowerCase().includes(search) ||
            user.country.toLowerCase().includes(search)
        );
    });

    return (
        <Box minH="100vh" bg="gray.50">
            <Header />

            <Container maxW="1200px" py={8}>
                <Flex justify="space-between" align="center" mb={8} direction={{ base: 'column', md: 'row' }} gap={4}>
                    <Box>
                        <Heading size="xl" color="gray.800">User Directory</Heading>
                        <Text color="gray.600">Search and manage your users</Text>
                    </Box>
                    <Stack direction="row" spacing={4}>
                        <Button
                            leftIcon={<FiRefreshCw />}
                            onClick={loadUsers}
                            colorScheme="blue"
                            variant="outline"
                            isLoading={loading}
                        >
                            Refresh
                        </Button>
                        <Button
                            leftIcon={<FiPlus />}
                            onClick={handleAddUser}
                            colorScheme="blue"
                            boxShadow="md"
                        >
                            Add User
                        </Button>
                    </Stack>
                </Flex>

                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

                {error && (
                    <Alert status="error" borderRadius="md" mb={6}>
                        <AlertIcon />
                        <Box>
                            <AlertTitle>Connection Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Box>
                    </Alert>
                )}

                {loading ? (
                    <Center py={20}>
                        <VStack spacing={4}>
                            <Spinner size="xl" thickness="4px" speed="0.65s" color="blue.500" />
                            <Text color="gray.500">Fetching users...</Text>
                        </VStack>
                    </Center>
                ) : (
                    <>
                        {filteredUsers.length === 0 ? (
                            <Center py={20}>
                                <VStack>
                                    <Heading size="md" color="gray.400">No users found</Heading>
                                    <Text color="gray.500">Try adjusting your search criteria</Text>
                                </VStack>
                            </Center>
                        ) : (
                            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
                                {filteredUsers.map(user => (
                                    <UserCard key={user.id} user={user} onDelete={handleDelete} />
                                ))}
                            </SimpleGrid>
                        )}
                    </>
                )}
            </Container>
        </Box>
    );
};

export default UserListPage;
