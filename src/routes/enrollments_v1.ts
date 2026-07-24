import { Router, type Request, type Response } from "express";
import {
  zStudentPostBody,
  zStudentPutBody,
  zStudentId,
} from "../libs/zodValidators.js";

import type { Student, Course } from "../libs/types.js";

// import database
import { students, courses } from "../db/db.js";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  try {
    const studentId = req.query.studentId as string;
    const courseNo = req.query.courseNo as string;
    if((!studentId && !courseNo) || (studentId && courseNo)){
        return res.status(400).json({
            ok : false,
            message : "Please provide either studentId or courseNo and not both!!"
        })
    }
    if (courseNo) {
      let filtered_students = students.filter(
        (student) => student.courses?.includes(courseNo)
      ).map(students=>({
        studentId : students.studentId,
        firstname : students.firstName,
        lastname : students.lastName,
        program : students.program
      }));
      return res.status(200).json({
        success: true,
        students: filtered_students,
      });
    }
    
    if(studentId){
        const filtered_students = students.filter(
        (student) => student.studentId === studentId
      ).map(student=>({
        courses : student.courses
      }));
    
      return res.status(200).json({
        success: true,
        courses: courses.filter(c => filtered_students[0]?.courses?.includes(c.courseId)).map((course) => ({
            courseNo : course.courseId,
            title : course.courseTitle

        })),
      });

    }else {
      return res.status(200).json({
        success: true,
        data: students,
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