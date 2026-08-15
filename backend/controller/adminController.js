import { User } from "../model/userModel.js";
import ApiResponse from "../response/pattern.js";
import { Event } from "../model/eventModel.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -verificationToken -resetPasswordToken");

    return res.status(200).json(
      new ApiResponse(
        true,
        users,
        "Users fetched successfully"
      )
    );
  } catch (error) {
    console.error("Get All Users Error:", error);

    return res.status(500).json(
      new ApiResponse(
        false,
        null,
        "Internal Server Error"
      )
    );
  }
};

export const blockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json(
        new ApiResponse(
          false,
          null,
          "User not found"
        )
      );
    }

    if (user.role === "admin") {
      return res.status(403).json(
        new ApiResponse(
          false,
          null,
          "Admin cannot be blocked"
        )
      );
    }

    user.isBlocked = true;

    await user.save();

    return res.status(200).json(
      new ApiResponse(
        true,
        null,
        "User blocked successfully"
      )
    );
  } catch (error) {
    console.error("Block User Error:", error);

    return res.status(500).json(
      new ApiResponse(
        false,
        null,
        error.message
      )
    );
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json(
        new ApiResponse(
          false,
          null,
          "User not found"
        )
      );
    }

    if (user.role === "admin") {
      return res.status(403).json(
        new ApiResponse(
          false,
          null,
          "Admin cannot be deleted"
        )
      );
    }

    await User.findByIdAndDelete(userId);

    return res.status(200).json(
      new ApiResponse(
        true,
        null,
        "User deleted successfully"
      )
    );
  } catch (error) {
    console.error("Delete User Error:", error);

    return res.status(500).json(
      new ApiResponse(
        false,
        null,
        error.message
      )
    );
  }
};

export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("creator", "fullName email")
      .sort({ createdAt: -1 });

    return res.status(200).json(
      new ApiResponse(
        true,
        events,
        "Events fetched successfully"
      )
    );
  } catch (error) {
    console.error("Get All Events Error:", error);

    return res.status(500).json(
      new ApiResponse(
        false,
        null,
        error.message
      )
    );
  }
};