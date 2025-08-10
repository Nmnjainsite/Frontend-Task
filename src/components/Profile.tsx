import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  joinDate: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
}

const Profile: React.FC = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState<UserProfile>({
    firstName: "John",
    lastName: "Doe",
    email: user?.email || "",
    phone: "+1 (555) 123-4567",
    department: "Engineering",
    role: "Senior Software Developer",
    joinDate: "2023-01-15",
    address: "123 Main St, San Francisco, CA 94102",
    emergencyContact: "Jane Doe",
    emergencyPhone: "+1 (555) 987-6543",
  });

  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedProfile(profile);
  };

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setEditedProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getInitials = () => {
    return `${profile.firstName[0]}${profile.lastName[0]}`;
  };

  const InputField = ({
    label,
    field,
    type = "text",
    disabled = false,
  }: {
    label: string;
    field: keyof UserProfile;
    type?: string;
    disabled?: boolean;
  }) => (
    <div>
      <label
        className={`block text-sm font-medium ${
          isDark ? "text-gray-300" : "text-gray-700"
        } mb-2`}
      >
        {label}
      </label>
      {isEditing && !disabled ? (
        <input
          type={type}
          value={editedProfile[field]}
          onChange={(e) => handleInputChange(field, e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            isDark
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300 text-gray-900"
          } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
        />
      ) : (
        <div
          className={`w-full px-3 py-2 border rounded-md ${
            isDark
              ? "bg-gray-800 border-gray-600 text-gray-300"
              : "bg-gray-50 border-gray-300 text-gray-900"
          }`}
        >
          {field === "joinDate" ? formatDate(profile[field]) : profile[field]}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            className={`text-3xl font-bold ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            Profile Settings
          </h1>
          <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Manage your personal information and account settings
          </p>
        </div>
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="mt-4 sm:mt-0 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
          >
            Edit Profile
          </button>
        ) : (
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button
              onClick={handleCancel}
              className={`px-4 py-2 border rounded-lg font-medium transition-colors duration-200 ${
                isDark
                  ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-xl shadow-lg p-6`}
      >
        <div className="flex items-center space-x-6">
          <div className="flex-shrink-0">
            <div className="h-24 w-24 rounded-full bg-indigo-500 flex items-center justify-center text-white text-2xl font-bold">
              {getInitials()}
            </div>
          </div>
          <div className="flex-1">
            <h2
              className={`text-2xl font-bold ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {profile.firstName} {profile.lastName}
            </h2>
            <p
              className={`text-lg ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {profile.role}
            </p>
            <p
              className={`text-sm ${
                isDark ? "text-gray-500" : "text-gray-500"
              }`}
            >
              {profile.department} • Joined {formatDate(profile.joinDate)}
            </p>
          </div>
          <div
            className={`hidden sm:block px-4 py-2 rounded-lg ${
              isDark
                ? "bg-green-900 text-green-300"
                : "bg-green-100 text-green-800"
            }`}
          >
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm font-medium">Active</span>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-xl shadow-lg p-6`}
      >
        <h3
          className={`text-lg font-semibold mb-6 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label="First Name" field="firstName" />
          <InputField label="Last Name" field="lastName" />
          <InputField
            label="Email Address"
            field="email"
            type="email"
            disabled
          />
          <InputField label="Phone Number" field="phone" type="tel" />
          <InputField label="Department" field="department" disabled />
          <InputField label="Role" field="role" disabled />
        </div>
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-xl shadow-lg p-6`}
      >
        <h3
          className={`text-lg font-semibold mb-6 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Employment Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label="Join Date" field="joinDate" type="date" disabled />
          <div>
            <label
              className={`block text-sm font-medium ${
                isDark ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              Employee Status
            </label>
            <div
              className={`w-full px-3 py-2 border rounded-md ${
                isDark
                  ? "bg-gray-800 border-gray-600 text-gray-300"
                  : "bg-gray-50 border-gray-300 text-gray-900"
              }`}
            >
              Active Employee
            </div>
          </div>
        </div>

        <div className="mt-6">
          <InputField label="Address" field="address" />
        </div>
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-xl shadow-lg p-6`}
      >
        <h3
          className={`text-lg font-semibold mb-6 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Emergency Contact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label="Contact Name" field="emergencyContact" />
          <InputField label="Contact Phone" field="emergencyPhone" type="tel" />
        </div>
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-xl shadow-lg p-6`}
      >
        <h3
          className={`text-lg font-semibold mb-6 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Account Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            className={`p-4 rounded-lg ${
              isDark ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">
                {Math.floor(
                  (new Date().getTime() -
                    new Date(profile.joinDate).getTime()) /
                    (1000 * 60 * 60 * 24)
                )}
              </div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Days with Company
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg ${
              isDark ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">15</div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Leave Days Used
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg ${
              isDark ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">10</div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Leave Days Remaining
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-xl shadow-lg p-6`}
      >
        <h3
          className={`text-lg font-semibold mb-6 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Security Settings
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p
                className={`font-medium ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Password
              </p>
              <p
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Last changed 30 days ago
              </p>
            </div>
            <button
              className={`px-4 py-2 border rounded-md text-sm font-medium ${
                isDark
                  ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              } transition-colors duration-200`}
            >
              Change Password
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p
                className={`font-medium ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Two-Factor Authentication
              </p>
              <p
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Add an extra layer of security
              </p>
            </div>
            <button
              className={`px-4 py-2 border rounded-md text-sm font-medium ${
                isDark
                  ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              } transition-colors duration-200`}
            >
              Enable
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
