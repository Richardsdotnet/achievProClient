import { useState, useEffect, useRef } from 'react';
import bridge, { VKBridge } from '@vkontakte/vk-bridge';
import {
  AdaptivityProvider,
  AppRoot,
  ConfigProvider,
} from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';

import { HomePage } from './components/pages/HomePage';
import { AppContent } from './components/pages/AppContent';
import { AchievementsPage } from './components/pages/AchievementsPage';
import { MessageDisplay } from './components/ui/MessageDisplay';

import { AchievementDetailModal, AchievementDetailModalRef } from './components/modals/AchievementDetailModal';
import { AchievementFormModal, AchievementFormModalRef } from './components/modals/AchievementFormModal';
import { ConfirmDeleteModal, ConfirmDeleteModalRef } from './components/modals/ConfirmDeleteModal';

import { apiService, Achievement, AchievementRequest } from './apiService';

declare global {
  interface Window {
    vkBridge?: VKBridge;
  }
}

// Define simple page states
type Page = 'home' | 'appContent' | 'achievementsPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const [vkBridgeLaunchParams, setVkBridgeLaunchParams] = useState<string>('');
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [achievementToDelete, setAchievementToDelete] = useState<number | null>(null);
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null);

  const formModalRef = useRef<AchievementFormModalRef>(null);
  const deleteModalRef = useRef<ConfirmDeleteModalRef>(null);
  const detailModalRef = useRef<AchievementDetailModalRef>(null);

  useEffect(() => {
    const vkBridgeScript = document.createElement('script');
    vkBridgeScript.src = 'https://unpkg.com/@vkontakte/vk-bridge/dist/browser.min.js';
    vkBridgeScript.id = 'vk-bridge-cdn';
    vkBridgeScript.async = true;

    vkBridgeScript.onload = () => {
      async function initVKBridge() {
        if (window.vkBridge) {
          try {
            await window.vkBridge.send('VKWebAppInit');
            const urlParams = new URLSearchParams(window.location.search);
            // This is the part that ensures the app only launches with valid parameters
            if (urlParams.toString().length > 0) {
              setVkBridgeLaunchParams(window.location.search);
            }
            const config = await bridge.send('VKWebAppGetConfig');
            setScheme(config.appearance === 'dark' ? 'dark' : 'light');
          } catch (error) {
            console.error('VK Bridge Init failed', error);
            // In a production app, you might want a user-facing error message here
          }
        }
      }
      initVKBridge();
    };

    if (!document.getElementById(vkBridgeScript.id)) {
      document.head.appendChild(vkBridgeScript);
    }

    return () => {
      const existingVK = document.getElementById(vkBridgeScript.id);
      if (existingVK) document.head.removeChild(existingVK);
    };
  }, []);

  useEffect(() => {
    const fetchAchievements = async () => {
      setIsLoading(true);
      try {
        if (vkBridgeLaunchParams) {
          const data = await apiService.getAllAchievements(vkBridgeLaunchParams);
          setAchievements(data);
        }
      } catch (error) {
        console.error("Failed to fetch achievements:", error);
        showMessage("Could not load achievements. Please check your connection and try again.", 'error');
      } finally {
        setIsLoading(false);
      }
    };
    if (vkBridgeLaunchParams) {
      fetchAchievements();
    }
  }, [vkBridgeLaunchParams]);

  const showMessage = (msg: string, type: 'success' | 'error' = 'success') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), 4000);
  };

  const goToHomePage = () => setCurrentPage('home');
  const goToDashboardPage = () => setCurrentPage('appContent');
  const goToAchievementsListPage = () => setCurrentPage('achievementsPage');

  const handleGetStarted = () => {
      goToDashboardPage();
  };

  const handleSelectAchievement = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    detailModalRef.current?.show();
  };

  const handleAddNew = () => {
    setEditingAchievement(null);
    formModalRef.current?.show();
  };

  const handleEdit = (achievement: Achievement) => {
    setEditingAchievement(achievement);
    detailModalRef.current?.close(() => {
      formModalRef.current?.show();
    });
  };

  const handleCancelForm = () => {
    formModalRef.current?.close();
  };

  const handleBackFromDetailToAchievementsPage = () => {
    detailModalRef.current?.close(() => {
      goToAchievementsListPage();
    });
  };

  const handleDeleteRequest = (id: number) => {
    setAchievementToDelete(id);
    detailModalRef.current?.close(() => {
      deleteModalRef.current?.show();
    });
  };

  const cancelDelete = () => {
    setAchievementToDelete(null);
    deleteModalRef.current?.close();
  };

  const handleSave = async (data: AchievementRequest) => {
    try {
      if (editingAchievement) {
        const updated = await apiService.updateAchievement(editingAchievement.id, data, vkBridgeLaunchParams);
        setAchievements(prev => prev.map(ach => ach.id === updated.id ? updated : ach));
        showMessage('Achievement updated successfully.');
      } else {
        const newAchievement = await apiService.createAchievement(data, vkBridgeLaunchParams);
        setAchievements(prev => [...prev, newAchievement]);
        showMessage('Achievement added. Keep up the great work!');
      }
      formModalRef.current?.close();
    } catch (error) {
      console.error("Failed to save achievement:", error);
      showMessage('Failed to save achievement. Please try again.', 'error');
    }
  };

  const executeDelete = async () => {
    if (achievementToDelete === null) return;
    try {
      await apiService.deleteAchievement(achievementToDelete, vkBridgeLaunchParams);
      setAchievements(prev => prev.filter(ach => ach.id !== achievementToDelete));
      showMessage('Achievement deleted successfully.');
      setSelectedAchievement(null);
    } catch (error) {
      console.error("Failed to delete achievement:", error);
      showMessage('Failed to delete achievement. Please try again.', 'error');
    } finally {
      setAchievementToDelete(null);
      deleteModalRef.current?.close();
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onGetStarted={handleGetStarted} />;
      case 'appContent':
        return (
          <AppContent
            onGoHome={goToHomePage}
            onGoToAchievementsPage={goToAchievementsListPage}
            launchParams={vkBridgeLaunchParams}
            achievements={achievements}
            isLoading={isLoading}
            onAddNew={handleAddNew}
          />
        );
      case 'achievementsPage':
        return (
          <AchievementsPage
            achievements={achievements}
            onSelectAchievement={handleSelectAchievement}
            onAddNewAchievement={handleAddNew}
            onBack={goToDashboardPage}
            isLoading={isLoading}
          />
        );
      default:
        return <HomePage onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <ConfigProvider colorScheme={scheme}>
      <AdaptivityProvider>
        <AppRoot>
          {renderPage()}
          <AchievementFormModal
            ref={formModalRef}
            onSave={handleSave}
            onCancel={handleCancelForm}
            currentAchievement={editingAchievement}
            key={editingAchievement ? editingAchievement.id : 'new-achievement-form'}
          />
          <ConfirmDeleteModal ref={deleteModalRef} onConfirm={executeDelete} onCancel={cancelDelete} />
          <AchievementDetailModal
            ref={detailModalRef}
            achievement={selectedAchievement}
            onEdit={handleEdit}
            onDelete={handleDeleteRequest}
            onBack={handleBackFromDetailToAchievementsPage}
            onCancel={() => detailModalRef.current?.close()}
          />
          <MessageDisplay message={message} type={messageType} />
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
};

export default App;
