import React from 'react';
import { HomeModule } from '../components/HomeModule.jsx';

export const DashboardPage = ({ data, onQuickAction, onTabChange }) => {
  return (
    <div className="w-full">
      <HomeModule
        data={data}
        onQuickAction={onQuickAction}
        onTabChange={onTabChange}
      />
    </div>
  );
};
