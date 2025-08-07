import { createSignal, Show } from 'solid-js';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  Edit3, 
  Camera, 
  Save,
  X,
  Building2,
  Badge,
  Clock,
  Activity,
  Award,
  Briefcase
} from 'lucide-solid';
import { authStore } from '../stores/authStore';
import { appStore } from '../stores/appStore';

export default function Profile() {
  const [isEditing, setIsEditing] = createSignal(false);
  const [editedName, setEditedName] = createSignal(authStore.user?.name || '');
  const [editedEmail, setEditedEmail] = createSignal(authStore.user?.email || '');
  const [editedPhone, setEditedPhone] = createSignal('');
  const [editedAddress, setEditedAddress] = createSignal('');

  const handleSaveChanges = () => {
    // Here you would normally save to your backend
    console.log('Saving changes:', {
      name: editedName(),
      email: editedEmail(),
      phone: editedPhone(),
      address: editedAddress()
    });
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditedName(authStore.user?.name || '');
    setEditedEmail(authStore.user?.email || '');
    setEditedPhone('');
    setEditedAddress('');
    setIsEditing(false);
  };

  const getInitials = () => {
    const name = authStore.user?.name || '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div class="space-y-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            My Profile
          </h1>
          <p class="text-gray-600 mt-1">
            Manage your personal information and account settings
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div class="lg:col-span-1">
          <div class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            {/* Profile Picture */}
            <div class="text-center mb-8">
              <div class="relative inline-block">
                <div class="w-32 h-32 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl mx-auto">
                  <span class="text-white text-4xl font-bold">
                    {getInitials()}
                  </span>
                </div>
                <button class="absolute bottom-2 right-2 p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                  <Camera class="w-4 h-4 text-gray-600" />
                </button>
                <div class="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
              </div>
              
              <h2 class="text-2xl font-bold text-gray-800 mt-4">
                {authStore.user?.name}
              </h2>
              <p class="text-gray-600 mb-2">{authStore.user?.email}</p>
              
              <div class="inline-flex items-center px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-medium">
                <Shield class="w-4 h-4 mr-2" />
                {authStore.user?.role === 'admin' ? 'Administrator' : 'User'}
              </div>
            </div>

            {/* Quick Stats */}
            <div class="space-y-4">
              <div class="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <div class="flex items-center space-x-3">
                  <div class="p-2 bg-blue-500 rounded-lg">
                    <Calendar class="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Member Since</p>
                    <p class="font-semibold text-gray-800">{formatDate(new Date('2024-01-15'))}</p>
                  </div>
                </div>
              </div>

              <div class="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                <div class="flex items-center space-x-3">
                  <div class="p-2 bg-green-500 rounded-lg">
                    <Activity class="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Last Active</p>
                    <p class="font-semibold text-gray-800">Online now</p>
                  </div>
                </div>
              </div>

              <Show when={authStore.user?.role === 'company_user' && appStore.currentCompany}>
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl">
                  <div class="flex items-center space-x-3">
                    <div class="p-2 bg-orange-500 rounded-lg">
                      <Building2 class="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Company</p>
                      <p class="font-semibold text-gray-800">{appStore.currentCompany?.name}</p>
                    </div>
                  </div>
                </div>
              </Show>
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div class="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            <div class="flex items-center justify-between mb-6">
              <div class="flex items-center space-x-3">
                <div class="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                  <User class="w-5 h-5 text-white" />
                </div>
                <h3 class="text-xl font-bold text-gray-800">Personal Information</h3>
              </div>
              <Show when={!isEditing()} fallback={
                <div class="flex space-x-2">
                  <button 
                    onClick={handleSaveChanges}
                    class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
                  >
                    <Save class="w-4 h-4" />
                    <span>Save</span>
                  </button>
                  <button 
                    onClick={cancelEdit}
                    class="flex items-center space-x-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-xl hover:bg-gray-400 transition-colors"
                  >
                    <X class="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                </div>
              }>
                <button 
                  onClick={() => setIsEditing(true)}
                  class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                >
                  <Edit3 class="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              </Show>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <Show when={isEditing()} fallback={
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span class="text-gray-800">{authStore.user?.name}</span>
                  </div>
                }>
                  <input
                    type="text"
                    value={editedName()}
                    onInput={(e) => setEditedName(e.target.value)}
                    class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </Show>
              </div>

              {/* Email */}
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <Show when={isEditing()} fallback={
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center space-x-2">
                    <Mail class="w-4 h-4 text-gray-500" />
                    <span class="text-gray-800">{authStore.user?.email}</span>
                  </div>
                }>
                  <div class="relative">
                    <Mail class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                      type="email"
                      value={editedEmail()}
                      onInput={(e) => setEditedEmail(e.target.value)}
                      class="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </Show>
              </div>

              {/* Phone */}
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <Show when={isEditing()} fallback={
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center space-x-2">
                    <Phone class="w-4 h-4 text-gray-500" />
                    <span class="text-gray-800">+1 (555) 123-4567</span>
                  </div>
                }>
                  <div class="relative">
                    <Phone class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                      type="tel"
                      value={editedPhone()}
                      onInput={(e) => setEditedPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      class="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </Show>
              </div>

              {/* Address */}
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <Show when={isEditing()} fallback={
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center space-x-2">
                    <MapPin class="w-4 h-4 text-gray-500" />
                    <span class="text-gray-800">123 Business District, Jakarta</span>
                  </div>
                }>
                  <div class="relative">
                    <MapPin class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                      type="text"
                      value={editedAddress()}
                      onInput={(e) => setEditedAddress(e.target.value)}
                      placeholder="123 Business District, Jakarta"
                      class="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </Show>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
            <div class="flex items-center space-x-3 mb-6">
              <div class="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <Badge class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-xl font-bold text-gray-800">Account Details</h3>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                <div class="flex items-center space-x-3">
                  <div class="p-2 bg-blue-500 rounded-lg">
                    <Shield class="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Account Type</p>
                    <p class="font-semibold text-gray-800">
                      {authStore.user?.role === 'admin' ? 'Administrator' : 'Standard User'}
                    </p>
                  </div>
                </div>
              </div>

              <div class="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                <div class="flex items-center space-x-3">
                  <div class="p-2 bg-green-500 rounded-lg">
                    <Calendar class="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Account Created</p>
                    <p class="font-semibold text-gray-800">{formatDate(new Date('2024-01-15'))}</p>
                  </div>
                </div>
              </div>

              <div class="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100">
                <div class="flex items-center space-x-3">
                  <div class="p-2 bg-orange-500 rounded-lg">
                    <Clock class="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Last Login</p>
                    <p class="font-semibold text-gray-800">Today at 09:32 AM</p>
                  </div>
                </div>
              </div>

              <div class="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                <div class="flex items-center space-x-3">
                  <div class="p-2 bg-purple-500 rounded-lg">
                    <Award class="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Status</p>
                    <p class="font-semibold text-green-600">Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Information - Only show for company users */}
          <Show when={authStore.user?.role === 'company_user' && appStore.currentCompany}>
            <div class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg">
              <div class="flex items-center space-x-3 mb-6">
                <div class="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl">
                  <Briefcase class="w-5 h-5 text-white" />
                </div>
                <h3 class="text-xl font-bold text-gray-800">Company Information</h3>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl border border-indigo-100">
                  <div class="flex items-center space-x-3">
                    <div class="p-2 bg-indigo-500 rounded-lg">
                      <Building2 class="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Company Name</p>
                      <p class="font-semibold text-gray-800">{appStore.currentCompany?.name}</p>
                    </div>
                  </div>
                </div>

                <div class="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl border border-cyan-100">
                  <div class="flex items-center space-x-3">
                    <div class="p-2 bg-cyan-500 rounded-lg">
                      <Badge class="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Company Code</p>
                      <p class="font-semibold text-gray-800">{appStore.currentCompany?.code}</p>
                    </div>
                  </div>
                </div>

                <div class="md:col-span-2 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-100">
                  <div class="flex items-center space-x-3">
                    <div class="p-2 bg-emerald-500 rounded-lg">
                      <Briefcase class="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Industry</p>
                      <p class="font-semibold text-gray-800">{appStore.currentCompany?.industry}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
} 