/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScreenType, UserRole, ChildProfile, Student } from './types';
import { CHILDREN_PROFILES, STUDENTS_LIST } from './data/mockData';

// Shared Components
import { TopHeader } from './components/TopHeader';
import { BottomNavBar } from './components/BottomNavBar';
import { DeviceFrameWrapper } from './components/DeviceFrameWrapper';

// Screen Components
import { LoginScreen } from './components/screens/LoginScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { MemorizationScreen } from './components/screens/MemorizationScreen';
import { HomeworkScreen } from './components/screens/HomeworkScreen';
import { EvaluationsScreen } from './components/screens/EvaluationsScreen';
import { AttendanceScreen } from './components/screens/AttendanceScreen';
import { TeacherDashboardScreen } from './components/screens/TeacherDashboardScreen';

// Modals
import { TeacherQuickActionModal } from './components/modals/TeacherQuickActionModal';
import { ExcuseRequestModal } from './components/modals/ExcuseRequestModal';
import { CertificateModal } from './components/modals/CertificateModal';
import { ImageViewerModal } from './components/modals/ImageViewerModal';
import { AudioPlayerModal } from './components/modals/AudioPlayerModal';
import { AudioRecorderModal } from './components/modals/AudioRecorderModal';
import { SiblingSwitcherModal } from './components/modals/SiblingSwitcherModal';
import { NotificationsModal } from './components/modals/NotificationsModal';

export default function App() {
  // Navigation & Role State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [userRole, setUserRole] = useState<UserRole>('parent');
  const [selectedChild, setSelectedChild] = useState<ChildProfile>(CHILDREN_PROFILES[0]);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(2);

  // Modals Visibility
  const [isExcuseModalOpen, setIsExcuseModalOpen] = useState(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
  const [isSiblingSwitcherOpen, setIsSiblingSwitcherOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAudioRecorderOpen, setIsAudioRecorderOpen] = useState(false);

  // Dynamic Modals
  const [imageViewerState, setImageViewerState] = useState<{
    isOpen: boolean;
    imageUrl: string;
    title: string;
  }>({
    isOpen: false,
    imageUrl: '',
    title: '',
  });

  const [audioPlayerState, setAudioPlayerState] = useState<{
    isOpen: boolean;
    title: string;
    duration: string;
  }>({
    isOpen: false,
    title: '',
    duration: '0:30',
  });

  const [teacherActionStudent, setTeacherActionStudent] = useState<Student | null>(
    STUDENTS_LIST[0]
  );
  const [isTeacherActionOpen, setIsTeacherActionOpen] = useState(false);

  // Role toggle handler
  const handleToggleRole = () => {
    const nextRole = userRole === 'parent' ? 'teacher' : 'parent';
    setUserRole(nextRole);
    if (nextRole === 'teacher') {
      setCurrentScreen('teacher');
    } else {
      setCurrentScreen('home');
    }
  };

  // Open Audio Player helper
  const handleOpenAudioPlayer = (title: string, duration: string) => {
    setAudioPlayerState({
      isOpen: true,
      title,
      duration,
    });
  };

  // Open Image Lightbox helper
  const handleOpenImageViewer = (imageUrl: string, title: string) => {
    setImageViewerState({
      isOpen: true,
      imageUrl,
      title,
    });
  };

  // Student selection in Teacher view
  const handleSelectStudentForAction = (student: Student) => {
    setTeacherActionStudent(student);
    setIsTeacherActionOpen(true);
  };

  return (
    <DeviceFrameWrapper
      currentScreen={currentScreen}
      onSelectScreen={setCurrentScreen}
      userRole={userRole}
      onToggleRole={handleToggleRole}
      lang="ar"
      onToggleLang={() => {}}
    >
      {/* Screen Routing */}
      {currentScreen === 'login' ? (
        <LoginScreen
          onLoginSuccess={(role) => {
            setUserRole(role);
            setCurrentScreen(role === 'teacher' ? 'teacher' : 'home');
          }}
          onNavigate={(screen) => setCurrentScreen(screen)}
        />
      ) : (
        <div className="flex-1 flex flex-col justify-between min-h-[730px]">
          {/* Top Header */}
          <TopHeader
            currentScreen={currentScreen}
            child={selectedChild}
            userRole={userRole}
            unreadNotificationsCount={unreadNotificationsCount}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onOpenSiblingSwitcher={() => setIsSiblingSwitcherOpen(true)}
            onSwitchRole={handleToggleRole}
          />

          {/* Main Body Content */}
          <main className="flex-1 px-3 sm:px-4">
            {currentScreen === 'home' && (
              <HomeScreen
                child={selectedChild}
                onNavigate={(screen) => setCurrentScreen(screen)}
                onOpenAudioPlayer={(title, duration) =>
                  handleOpenAudioPlayer(title, duration)
                }
                onOpenImageViewer={(imageUrl, title) =>
                  handleOpenImageViewer(imageUrl, title)
                }
                onOpenSiblingSwitcher={() => setIsSiblingSwitcherOpen(true)}
                onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
              />
            )}

            {currentScreen === 'memorization' && (
              <MemorizationScreen
                onOpenAudioPlayer={(title, duration) =>
                  handleOpenAudioPlayer(title, duration)
                }
                onOpenAudioRecorder={() => setIsAudioRecorderOpen(true)}
              />
            )}

            {currentScreen === 'homework' && (
              <HomeworkScreen
                onOpenAudioRecorder={() => setIsAudioRecorderOpen(true)}
                onOpenImageViewer={(url, title) => handleOpenImageViewer(url, title)}
              />
            )}

            {currentScreen === 'evaluations' && (
              <EvaluationsScreen
                child={selectedChild}
                onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
              />
            )}

            {currentScreen === 'attendance' && (
              <AttendanceScreen
                onOpenExcuseModal={() => setIsExcuseModalOpen(true)}
              />
            )}

            {currentScreen === 'teacher' && (
              <TeacherDashboardScreen
                onSelectStudentForAction={handleSelectStudentForAction}
                onOpenAudioRecorder={() => setIsAudioRecorderOpen(true)}
              />
            )}
          </main>

          {/* Persistent Bottom Navigation Bar */}
          <BottomNavBar
            currentScreen={currentScreen}
            onNavigate={(screen) => setCurrentScreen(screen)}
            userRole={userRole}
          />
        </div>
      )}

      {/* Global Interactive Modals */}
      <TeacherQuickActionModal
        student={teacherActionStudent}
        isOpen={isTeacherActionOpen}
        onClose={() => setIsTeacherActionOpen(false)}
        onSaveStudent={(updated) => {
          setTeacherActionStudent(updated);
        }}
        onOpenAudioRecorder={() => setIsAudioRecorderOpen(true)}
      />

      <ExcuseRequestModal
        isOpen={isExcuseModalOpen}
        onClose={() => setIsExcuseModalOpen(false)}
        childName={selectedChild.name}
      />

      <CertificateModal
        isOpen={isCertificateModalOpen}
        onClose={() => setIsCertificateModalOpen(false)}
        child={selectedChild}
      />

      <ImageViewerModal
        isOpen={imageViewerState.isOpen}
        onClose={() =>
          setImageViewerState((prev) => ({ ...prev, isOpen: false }))
        }
        imageUrl={imageViewerState.imageUrl}
        title={imageViewerState.title}
      />

      <AudioPlayerModal
        isOpen={audioPlayerState.isOpen}
        onClose={() =>
          setAudioPlayerState((prev) => ({ ...prev, isOpen: false }))
        }
        title={audioPlayerState.title}
        duration={audioPlayerState.duration}
      />

      <AudioRecorderModal
        isOpen={isAudioRecorderOpen}
        onClose={() => setIsAudioRecorderOpen(false)}
        onRecordingSaved={(duration) => {
          setUnreadNotificationsCount((prev) => prev + 1);
        }}
      />

      <SiblingSwitcherModal
        isOpen={isSiblingSwitcherOpen}
        onClose={() => setIsSiblingSwitcherOpen(false)}
        selectedChildId={selectedChild.id}
        onSelectChild={(child) => setSelectedChild(child)}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onClear={() => setUnreadNotificationsCount(0)}
      />
    </DeviceFrameWrapper>
  );
}
