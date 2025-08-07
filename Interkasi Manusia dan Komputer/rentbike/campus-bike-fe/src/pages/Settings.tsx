import { createSignal, Show } from 'solid-js';
import { 
  Settings as SettingsIcon, 
  Lock, 
  Bell, 
  Palette, 
  Globe, 
  Shield, 
  Mail, 
  Smartphone,
  Monitor,
  Moon,
  Sun,
  Eye,
  EyeOff,
  Check,
  X,
  Download,
  Trash2,
  Key,
  Database,
  AlertTriangle,
  Save,
  RefreshCw
} from 'lucide-solid';
import { authStore } from '../stores/authStore';

export default function Settings() {
  // Security Settings
  const [currentPassword, setCurrentPassword] = createSignal('');
  const [newPassword, setNewPassword] = createSignal('');
  const [confirmPassword, setConfirmPassword] = createSignal('');
  const [showCurrentPassword, setShowCurrentPassword] = createSignal(false);
  const [showNewPassword, setShowNewPassword] = createSignal(false);
  const [showConfirmPassword, setShowConfirmPassword] = createSignal(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = createSignal(false);

  // Notification Settings
  const [emailNotifications, setEmailNotifications] = createSignal(true);
  const [pushNotifications, setPushNotifications] = createSignal(true);
  const [maintenanceAlerts, setMaintenanceAlerts] = createSignal(true);
  const [systemUpdates, setSystemUpdates] = createSignal(false);
  const [weeklyReports, setWeeklyReports] = createSignal(true);

  // Appearance Settings
  const [theme, setTheme] = createSignal('light');
  const [language, setLanguage] = createSignal('en');
  const [timezone, setTimezone] = createSignal('UTC+7');
  const [dateFormat, setDateFormat] = createSignal('MM/DD/YYYY');

  // Privacy Settings
  const [profileVisibility, setProfileVisibility] = createSignal('team');
  const [activityTracking, setActivityTracking] = createSignal(true);
  const [dataSharing, setDataSharing] = createSignal(false);

  const handlePasswordChange = () => {
    if (newPassword() !== confirmPassword()) {
      alert('New passwords do not match');
      return;
    }
    console.log('Changing password...');
    // Reset form
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleExportData = () => {
    console.log('Exporting user data...');
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      console.log('Deleting account...');
    }
  };

  return (
    <div class="space-y-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Settings
          </h1>
          <p class="text-gray-600 mt-1">
            Manage your account preferences and application settings
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Settings Navigation */}
        <div class="xl:col-span-1">
          <div class="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg sticky top-6">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Settings Categories</h3>
            <nav class="space-y-2">
              <a href="#security" class="flex items-center space-x-3 p-3 rounded-xl bg-blue-50 text-blue-700 font-medium">
                <Lock class="w-4 h-4" />
                <span>Security</span>
              </a>
              <a href="#notifications" class="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors">
                <Bell class="w-4 h-4" />
                <span>Notifications</span>
              </a>
              <a href="#appearance" class="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors">
                <Palette class="w-4 h-4" />
                <span>Appearance</span>
              </a>
              <a href="#privacy" class="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors">
                <Shield class="w-4 h-4" />
                <span>Privacy</span>
              </a>
              <a href="#data" class="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors">
                <Database class="w-4 h-4" />
                <span>Data & Storage</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div class="xl:col-span-2 space-y-8">
          {/* Security Settings */}
          <div id="security" class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            <div class="flex items-center space-x-3 mb-6">
              <div class="p-2 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl">
                <Lock class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-xl font-bold text-gray-800">Security Settings</h3>
            </div>

            {/* Change Password */}
            <div class="mb-8 p-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-100">
              <h4 class="text-lg font-semibold text-gray-800 mb-4">Change Password</h4>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                  <div class="relative">
                    <input
                      type={showCurrentPassword() ? 'text' : 'password'}
                      value={currentPassword()}
                      onInput={(e) => setCurrentPassword(e.target.value)}
                      class="w-full pr-12 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword())}
                      class="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      <Show when={showCurrentPassword()} fallback={<Eye class="w-4 h-4 text-gray-500" />}>
                        <EyeOff class="w-4 h-4 text-gray-500" />
                      </Show>
                    </button>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <div class="relative">
                      <input
                        type={showNewPassword() ? 'text' : 'password'}
                        value={newPassword()}
                        onInput={(e) => setNewPassword(e.target.value)}
                        class="w-full pr-12 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword())}
                        class="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        <Show when={showNewPassword()} fallback={<Eye class="w-4 h-4 text-gray-500" />}>
                          <EyeOff class="w-4 h-4 text-gray-500" />
                        </Show>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                    <div class="relative">
                      <input
                        type={showConfirmPassword() ? 'text' : 'password'}
                        value={confirmPassword()}
                        onInput={(e) => setConfirmPassword(e.target.value)}
                        class="w-full pr-12 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Confirm new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword())}
                        class="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        <Show when={showConfirmPassword()} fallback={<Eye class="w-4 h-4 text-gray-500" />}>
                          <EyeOff class="w-4 h-4 text-gray-500" />
                        </Show>
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePasswordChange}
                  class="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Key class="w-4 h-4" />
                  <span>Change Password</span>
                </button>
              </div>
            </div>

            {/* Two-Factor Authentication */}
            <div class="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
              <div class="flex items-center justify-between">
                <div>
                  <h4 class="text-lg font-semibold text-gray-800">Two-Factor Authentication</h4>
                  <p class="text-sm text-gray-600 mt-1">Add an extra layer of security to your account</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={twoFactorEnabled()}
                    onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                    class="sr-only peer"
                  />
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div id="notifications" class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            <div class="flex items-center space-x-3 mb-6">
              <div class="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                <Bell class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-xl font-bold text-gray-800">Notification Settings</h3>
            </div>

            <div class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email Notifications */}
                <div class="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <Mail class="w-5 h-5 text-blue-600" />
                      <div>
                        <h4 class="font-medium text-gray-800">Email Notifications</h4>
                        <p class="text-sm text-gray-600">Receive notifications via email</p>
                      </div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={emailNotifications()}
                        onChange={(e) => setEmailNotifications(e.target.checked)}
                        class="sr-only peer"
                      />
                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>

                {/* Push Notifications */}
                <div class="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <Smartphone class="w-5 h-5 text-purple-600" />
                      <div>
                        <h4 class="font-medium text-gray-800">Push Notifications</h4>
                        <p class="text-sm text-gray-600">Receive push notifications</p>
                      </div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pushNotifications()}
                        onChange={(e) => setPushNotifications(e.target.checked)}
                        class="sr-only peer"
                      />
                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Specific Notification Types */}
              <div class="space-y-4">
                <h4 class="font-medium text-gray-800">Notification Types</h4>
                <div class="space-y-3">
                  {[
                    { label: 'Maintenance Alerts', value: maintenanceAlerts(), setter: setMaintenanceAlerts, description: 'Get notified about scheduled maintenance' },
                    { label: 'System Updates', value: systemUpdates(), setter: setSystemUpdates, description: 'Receive notifications about system updates' },
                    { label: 'Weekly Reports', value: weeklyReports(), setter: setWeeklyReports, description: 'Get weekly summary reports' }
                  ].map((item) => (
                    <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p class="font-medium text-gray-800">{item.label}</p>
                        <p class="text-sm text-gray-600">{item.description}</p>
                      </div>
                      <label class="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.value}
                          onChange={(e) => item.setter(e.target.checked)}
                          class="sr-only peer"
                        />
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Appearance Settings */}
          <div id="appearance" class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            <div class="flex items-center space-x-3 mb-6">
              <div class="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <Palette class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-xl font-bold text-gray-800">Appearance Settings</h3>
            </div>

            <div class="space-y-6">
              {/* Theme Selection */}
              <div>
                <h4 class="font-medium text-gray-800 mb-3">Theme</h4>
                <div class="grid grid-cols-3 gap-4">
                  {[
                    { value: 'light', label: 'Light', icon: Sun },
                    { value: 'dark', label: 'Dark', icon: Moon },
                    { value: 'system', label: 'System', icon: Monitor }
                  ].map((themeOption) => (
                    <button
                      onClick={() => setTheme(themeOption.value)}
                      class={`p-4 rounded-xl border-2 transition-all ${
                        theme() === themeOption.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <themeOption.icon class="w-6 h-6 mx-auto mb-2 text-gray-600" />
                      <p class="text-sm font-medium text-gray-800">{themeOption.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Language and Region */}
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Language</label>
                  <select
                    value={language()}
                    onChange={(e) => setLanguage(e.target.value)}
                    class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="en">English</option>
                    <option value="id">Indonesian</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                  <select
                    value={timezone()}
                    onChange={(e) => setTimezone(e.target.value)}
                    class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="UTC+7">UTC+7 (Jakarta)</option>
                    <option value="UTC+0">UTC+0 (London)</option>
                    <option value="UTC-5">UTC-5 (New York)</option>
                    <option value="UTC+9">UTC+9 (Tokyo)</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                <select
                  value={dateFormat()}
                  onChange={(e) => setDateFormat(e.target.value)}
                  class="w-full md:w-1/2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div id="privacy" class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            <div class="flex items-center space-x-3 mb-6">
              <div class="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
                <Shield class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-xl font-bold text-gray-800">Privacy Settings</h3>
            </div>

            <div class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Profile Visibility</label>
                <select
                  value={profileVisibility()}
                  onChange={(e) => setProfileVisibility(e.target.value)}
                  class="w-full md:w-1/2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="public">Public</option>
                  <option value="team">Team Only</option>
                  <option value="private">Private</option>
                </select>
              </div>

              <div class="space-y-4">
                {[
                  { label: 'Activity Tracking', value: activityTracking(), setter: setActivityTracking, description: 'Allow system to track your activity for analytics' },
                  { label: 'Data Sharing', value: dataSharing(), setter: setDataSharing, description: 'Share anonymized data to improve our services' }
                ].map((item) => (
                  <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p class="font-medium text-gray-800">{item.label}</p>
                      <p class="text-sm text-gray-600">{item.description}</p>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.value}
                        onChange={(e) => item.setter(e.target.checked)}
                        class="sr-only peer"
                      />
                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Data & Storage */}
          <div id="data" class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            <div class="flex items-center space-x-3 mb-6">
              <div class="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl">
                <Database class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-xl font-bold text-gray-800">Data & Storage</h3>
            </div>

            <div class="space-y-6">
              {/* Storage Usage */}
              <div class="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                <h4 class="font-medium text-gray-800 mb-3">Storage Usage</h4>
                <div class="space-y-3">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-600">Used</span>
                    <span class="font-medium">2.4 GB of 10 GB</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full" style="width: 24%"></div>
                  </div>
                </div>
              </div>

              {/* Data Export */}
              <div class="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                <h4 class="font-medium text-gray-800 mb-3">Export Data</h4>
                <p class="text-sm text-gray-600 mb-4">Download a copy of your account data</p>
                <button
                  onClick={handleExportData}
                  class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Download class="w-4 h-4" />
                  <span>Export Data</span>
                </button>
              </div>

              {/* Danger Zone */}
              <div class="p-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-200">
                <div class="flex items-center space-x-2 mb-3">
                  <AlertTriangle class="w-5 h-5 text-red-600" />
                  <h4 class="font-medium text-red-800">Danger Zone</h4>
                </div>
                <p class="text-sm text-gray-600 mb-4">These actions cannot be undone</p>
                <button
                  onClick={handleDeleteAccount}
                  class="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Trash2 class="w-4 h-4" />
                  <span>Delete Account</span>
                </button>
              </div>
            </div>
          </div>

          {/* Save Settings */}
          <div class="flex justify-end">
            <button class="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
              <Save class="w-4 h-4" />
              <span>Save All Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 