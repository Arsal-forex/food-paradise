import { useState } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import MenuManager from '../../components/admin/MenuManager'
import OrdersPanel from '../../components/admin/OrdersPanel'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('orders')
  usePageTitle('Admin Dashboard')

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'orders' ? <OrdersPanel /> : <MenuManager />}
    </AdminLayout>
  )
}
