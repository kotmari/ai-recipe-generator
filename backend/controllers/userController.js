import User from "../models/User.js";
import UserPreference from "../models/UserPreference.js";

/**
 *get user profile
 */

export const getProfile = async (req, res, next) => {
  try {
    const [user, preference] = await Promise.all([
      User.findById(req.user.id),
      UserPreference.findByUserId(req.user.id),
    ]);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      data: {
        user,
        preference,
      },
    });
  } catch (error) {
    next(error);
  }
};
/**
 *update user profile
 */

export const updateProfile = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const user = await User.update(req.user.id, { name, email });

    res.json({
      success: true,
      message: "Profile updated successfully",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};
/**
 *update user preferences
 */

export const updatePreferences = async (req, res, next) => {
  try {
    const preferences = await UserPreference.upsert(req.user.id, req.body);

    res.json({
      success: true,
      message: "Preferences updated successfully",
      data: { preferences },
    });
  } catch (error) {
    next(error);
  }
};

/**
 *change password
 */

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide current and new password",
      });
    }

    //verify current password

    const user = await User.findByEmail(req.user.email);
    const isValid = await User.verifyPassword(
      currentPassword,
      user.password_hash,
    );
    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    //update password
    await User.updatePassword(req.user.id, newPassword);

    res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    next(error);
  }
};

/**
 *delete account
 */

export const deleteAccount = async (req, res, next) => {
  try {
    await User.delete(req.user.id);

    res.json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
