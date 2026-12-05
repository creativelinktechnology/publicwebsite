import React from 'react';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';

const NotFound = () => (
    <PageHeader title="Page not found" lead="The page you are looking for does not exist.">
        <Button to="/">Go to the home page</Button>
    </PageHeader>
);

export default NotFound;
