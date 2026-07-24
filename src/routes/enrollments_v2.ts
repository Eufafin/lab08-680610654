import { Router, type Request, type Response } from "express";
import {
  zStudentPostBody,
  zStudentPutBody,
  zStudentId,
} from "../libs/zodValidators.js";

import type { Student, Course } from "../libs/types.js";

// import database
import { DB } from "../db/db.js";

const router = Router();

router.delete("/", (req: Request, res: Response) => {
  try {
    const { studentId, courseId } = req.body;

    if (!studentId || !courseId) {
      return res.status(400).json({
        success: false,
        message: "studentId and courseId are required",
      });
    }

    const enrollmentIndex = DB.enrollments.findIndex(
      (enrollment) =>
        enrollment.studentId === studentId &&
        enrollment.courseId === courseId
    );

    if (enrollmentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }


    DB.enrollments.splice(enrollmentIndex, 1);


    return res.status(200).json({
      success: true,
      message: "Enrollment has been deleted",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Something is wrong, please try again",
      error: err,
    });
  }
});


export default router;