import { useState } from 'react';
import MerchantLayout from 'src/components/Layouts/MerchantLayout';
import UserGroups from '../layout';
import { Box, Stack, Switch } from '@mui/material';
import Form from './form';
import SettingList from './settingList';

const Page = () => {
  const [tab, setTab] = useState('list');
  const [formId, setFormId] = useState(0);

  const handleTab = (tabName: string) => {
    setTab(tabName);
  };

  const handleFormId = (id: number) => {
    setFormId(id);
  };

  return (
    <MerchantLayout>
      <UserGroups tabActive={3}>
        <Box>
          {tab === 'form' && <Form handleTab={handleTab} formId={formId} />}
          {tab === 'list' && (
            <SettingList handleTab={handleTab} handleFormId={handleFormId} />
          )}
        </Box>
      </UserGroups>
    </MerchantLayout>
  );
};

export default Page;
