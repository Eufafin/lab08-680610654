import { Router, type Request, type Response } from "express";

// import database
import { DB } from "../db/db.js";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  try {
    const studentId = req.query.studentId as string;
    const courseId = req.query.courseId as string;

    if ((!studentId && !courseId) || (studentId && courseId)) {
      return res.status(400).json({
        success: false,
        message: "Please provide either studentId or courseId and not both!",
      });
    }

    if (courseId) {
      const enrollments = DB.enrollments.filter(
        (enrollment) => enrollment.courseId === courseId
      );

      const filteredStudents = enrollments
        .map((enrollment) =>
          DB.students.find(
            (student) => student.studentId === enrollment.studentId
          )
        )
        .filter((student) => student !== undefined)
        .map((student) => ({
          studentId: student!.studentId,
          firstName: student!.firstName,
          lastName: student!.lastName,
          program: student!.program,
        }));

      return res.status(200).json({
        success: true,
        students: filteredStudents,
      });
    }


    if (studentId) {
      const enrollments = DB.enrollments.filter(
        (enrollment) => enrollment.studentId === studentId
      );

      const filteredCourses = enrollments
        .map((enrollment) =>
          DB.courses.find(
            (course) => course.courseId === enrollment.courseId
          )
        )
        .filter((course) => course !== undefined)
        .map((course) => ({
          courseId: course!.courseId,
          title: course!.courseTitle,
        }));

      return res.status(200).json({
        success: true,
        courses: filteredCourses,
      });
    }
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Something is wrong, please try again",
      error: err,
    });
  }
});

export default router;