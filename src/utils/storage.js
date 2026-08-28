import { INITIAL_DATA, DEMO_USERS } from '../data/mockInitialData.js';

const STORAGE_PREFIX = 'lifehub_os_data_v2_';
const ACTIVE_USER_KEY = 'lifehub_active_user_id';
const USER_REGISTRY_KEY = 'lifehub_users_registry_v1';

// Get list of all registered users
export function getUserRegistry() {
  try {
    const raw = localStorage.getItem(USER_REGISTRY_KEY);
    if (!raw) {
      const initialRegistry = [
        {
          id: 'usr_me',
          name: 'Alex',
          email: 'nastyflakes78@gmail.com',
          role: 'Student & Software Builder',
          currencySymbol: 'KSh',
          enabledModules: ['education', 'finance', 'health', 'goals', 'career', 'social', 'calendar', 'analytics', 'ai'],
          primaryFocus: 'education',
          onboardingCompleted: true,
          createdAt: new Date().toISOString(),
        }
      ];
      localStorage.setItem(USER_REGISTRY_KEY, JSON.stringify(initialRegistry));
      return initialRegistry;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Error loading user registry', err);
    return [];
  }
}

// Save or update a user in the registry
export function saveUserToRegistry(user) {
  try {
    const registry = getUserRegistry();
    const existingIndex = registry.findIndex((u) => u.id === user.id || (user.email && u.email?.toLowerCase() === user.email.toLowerCase()));
    
    let updated;
    if (existingIndex >= 0) {
      updated = [...registry];
      updated[existingIndex] = { ...updated[existingIndex], ...user };
    } else {
      updated = [...registry, user];
    }
    localStorage.setItem(USER_REGISTRY_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error saving user to registry', err);
    return [];
  }
}

export function deleteUserFromRegistry(userId) {
  try {
    const registry = getUserRegistry().filter((u) => u.id !== userId);
    localStorage.setItem(USER_REGISTRY_KEY, JSON.stringify(registry));
    localStorage.removeItem(`${STORAGE_PREFIX}${userId}`);
    return registry;
  } catch (err) {
    console.error('Error deleting user', err);
    return [];
  }
}

export function getActiveUserId() {
  try {
    return localStorage.getItem(ACTIVE_USER_KEY) || 'usr_me';
  } catch (err) {
    return 'usr_me';
  }
}

export function setActiveUserId(userId) {
  try {
    localStorage.setItem(ACTIVE_USER_KEY, userId);
  } catch (err) {
    console.error('Error setting active user id', err);
  }
}

export function createNewUserAccount({
  name,
  email,
  role = 'Life Optimizer',
  currencySymbol = 'KSh',
  enabledModules = ['education', 'finance', 'health', 'goals', 'career', 'social', 'calendar', 'analytics', 'ai'],
  primaryFocus = 'goals',
  dailyQuote = 'Focus on continuous progression every single day.',
}) {
  const userId = 'usr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
  const newUser = {
    id: userId,
    name: (name || 'User').trim(),
    email: (email || '').trim(),
    role: (role || 'Life Optimizer').trim(),
    currencySymbol: currencySymbol || 'KSh',
    enabledModules: Array.isArray(enabledModules) && enabledModules.length > 0 ? enabledModules : ['education', 'finance', 'health', 'goals', 'career', 'social', 'calendar', 'analytics', 'ai'],
    primaryFocus: primaryFocus || 'goals',
    onboardingCompleted: true,
    createdAt: new Date().toISOString(),
  };

  // Add to registry
  saveUserToRegistry(newUser);
  setActiveUserId(userId);

  // Initialize 100% clean user data
  const initialUserData = {
    ...INITIAL_DATA,
    user: {
      ...INITIAL_DATA.user,
      id: userId,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      currencySymbol: newUser.currencySymbol,
      dailyQuote: dailyQuote,
      enabledModules: newUser.enabledModules,
      primaryFocus: newUser.primaryFocus,
      onboardingCompleted: true,
    },
    // Start completely clean with zero mock items
    accounts: [],
    transactions: [],
    savingsGoals: [],
    academicCourses: [],
    academicAssignments: [],
    academicProjects: [],
    studySessions: [],
    sideQuests: [],
    courses: [],
    jobApplications: [],
    portfolioProjects: [],
    dailyHealthLogs: [],
    weightLogs: [],
    workoutLogs: [],
    journalEntries: [],
    lifeLoopSpaces: [],
    circleFriends: [],
    memoryChapters: [],
    aiSuggestions: [],
    chatMessages: [],
    focusItems: [],
    goals: [],
    habits: [],
    tasks: [],
    calendarEvents: [],
    events: [],
    weeklyReviews: [],
    healthProfile: {
      weightKg: 0,
      targetWeightKg: 0,
      dailyWaterGoalLiters: 2.5,
      dailySleepGoalHours: 8.0,
      dailyWorkoutGoalMinutes: 30,
      bloodType: '',
      allergies: '',
    },
    integrations: {
      devStreakDays: 0,
      githubConnected: false,
      googleCalendarConnected: false,
    },
  };

  saveLifeHubData(initialUserData, userId);
  return { user: newUser, data: initialUserData };
}

export function loadLifeHubData(userId = getActiveUserId()) {
  try {
    const storageKey = `${STORAGE_PREFIX}${userId}`;
    const raw = localStorage.getItem(storageKey);
    
    // Find matching user from registry
    const registry = getUserRegistry();
    const registeredUser = registry.find((u) => u.id === userId);

    if (!raw) {
      if (registeredUser) {
        return {
          ...INITIAL_DATA,
          user: {
            ...INITIAL_DATA.user,
            id: registeredUser.id,
            name: registeredUser.name,
            email: registeredUser.email,
            role: registeredUser.role,
            currencySymbol: registeredUser.currencySymbol || 'KSh',
            enabledModules: registeredUser.enabledModules || ['education', 'finance', 'health', 'goals', 'career', 'social', 'calendar', 'analytics', 'ai'],
            primaryFocus: registeredUser.primaryFocus || 'goals',
            onboardingCompleted: registeredUser.onboardingCompleted ?? true,
          },
        };
      }
      return INITIAL_DATA;
    }

    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_DATA,
      ...parsed,
      user: {
        ...INITIAL_DATA.user,
        ...(registeredUser || {}),
        ...(parsed.user || {}),
        enabledModules: parsed.user?.enabledModules || registeredUser?.enabledModules || ['education', 'finance', 'health', 'goals', 'career', 'social', 'calendar', 'analytics', 'ai'],
        primaryFocus: parsed.user?.primaryFocus || registeredUser?.primaryFocus || 'goals',
      },
      healthProfile: { ...INITIAL_DATA.healthProfile, ...(parsed.healthProfile || {}) },
      integrations: { ...INITIAL_DATA.integrations, ...(parsed.integrations || {}) },
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
      savingsGoals: Array.isArray(parsed.savingsGoals) ? parsed.savingsGoals : [],
      academicCourses: Array.isArray(parsed.academicCourses) ? parsed.academicCourses : [],
      academicAssignments: Array.isArray(parsed.academicAssignments) ? parsed.academicAssignments : [],
      academicProjects: Array.isArray(parsed.academicProjects) ? parsed.academicProjects : [],
      studySessions: Array.isArray(parsed.studySessions) ? parsed.studySessions : [],
      sideQuests: Array.isArray(parsed.sideQuests) ? parsed.sideQuests : [],
      courses: Array.isArray(parsed.courses) ? parsed.courses : [],
      jobApplications: Array.isArray(parsed.jobApplications) ? parsed.jobApplications : [],
      portfolioProjects: Array.isArray(parsed.portfolioProjects) ? parsed.portfolioProjects : [],
      dailyHealthLogs: Array.isArray(parsed.dailyHealthLogs) ? parsed.dailyHealthLogs : [],
      weightLogs: Array.isArray(parsed.weightLogs) ? parsed.weightLogs : [],
      workoutLogs: Array.isArray(parsed.workoutLogs) ? parsed.workoutLogs : [],
      journalEntries: Array.isArray(parsed.journalEntries) ? parsed.journalEntries : [],
      lifeLoopSpaces: Array.isArray(parsed.lifeLoopSpaces) ? parsed.lifeLoopSpaces : [],
      circleFriends: Array.isArray(parsed.circleFriends) ? parsed.circleFriends : [],
      memoryChapters: Array.isArray(parsed.memoryChapters) ? parsed.memoryChapters : [],
      aiSuggestions: Array.isArray(parsed.aiSuggestions) ? parsed.aiSuggestions : [],
      chatMessages: Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [],
      focusItems: Array.isArray(parsed.focusItems) ? parsed.focusItems : [],
      goals: Array.isArray(parsed.goals) ? parsed.goals : [],
      habits: Array.isArray(parsed.habits) ? parsed.habits : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      events: Array.isArray(parsed.events) ? parsed.events : (Array.isArray(parsed.calendarEvents) ? parsed.calendarEvents : []),
      calendarEvents: Array.isArray(parsed.calendarEvents) ? parsed.calendarEvents : (Array.isArray(parsed.events) ? parsed.events : []),
      weeklyReviews: Array.isArray(parsed.weeklyReviews) ? parsed.weeklyReviews : [],
    };
  } catch (err) {
    console.error('Error loading data from localStorage', err);
    return INITIAL_DATA;
  }
}

export const loadAppData = loadLifeHubData;

export function saveLifeHubData(data, userId = getActiveUserId()) {
  try {
    const storageKey = `${STORAGE_PREFIX}${userId}`;
    localStorage.setItem(storageKey, JSON.stringify(data));
    
    // Also sync user profile updates to registry
    if (data.user) {
      saveUserToRegistry({
        id: userId,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        currencySymbol: data.user.currencySymbol,
        enabledModules: data.user.enabledModules,
        primaryFocus: data.user.primaryFocus,
        onboardingCompleted: data.user.onboardingCompleted ?? true,
      });
    }
  } catch (err) {
    console.error('Error saving data to localStorage', err);
  }
}

export const saveAppData = saveLifeHubData;

export function resetLifeHubData(userId = getActiveUserId()) {
  try {
    const storageKey = `${STORAGE_PREFIX}${userId}`;
    localStorage.removeItem(storageKey);
  } catch (err) {
    console.error('Error resetting data in localStorage', err);
  }
  return INITIAL_DATA;
}

export const resetToMockData = resetLifeHubData;

export function exportAppDataAsJSON(userId = getActiveUserId()) {
  const currentData = loadLifeHubData(userId);
  return JSON.stringify(currentData, null, 2);
}

export function importAppDataFromJSON(jsonString, userId = getActiveUserId()) {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed && typeof parsed === 'object') {
      saveLifeHubData(parsed, userId);
      return parsed;
    }
    return null;
  } catch (err) {
    console.error('Error parsing imported JSON', err);
    return null;
  }
}
