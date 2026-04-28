import { Input, InputGroup, InputLeftElement, Box } from '@chakra-ui/react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
    return (
        <Box mb={6}>
            <InputGroup size="lg">
                <InputLeftElement pointerEvents="none">
                    <FiSearch color="gray.300" />
                </InputLeftElement>
                <Input
                    type="text"
                    placeholder="Search by name, company, role, or country..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    borderRadius="full"
                    bg="white"
                    _dark={{ bg: 'gray.700' }}
                    boxShadow="md"
                    _focus={{ boxShadow: 'outline' }}
                />
            </InputGroup>
        </Box>
    );
};

export default SearchBar;
