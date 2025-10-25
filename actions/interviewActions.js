'use server';

import { db } from '@/utils/db';
import { MockInterview, UserAnswer } from '@/utils/schema';
import { v4 as uuidv4 } from 'uuid';
import { eq } from 'drizzle-orm';

export async function saveInterview(interviewData) {
  console.log("========= saveInterview called =========");
  console.log("Received data:", {
    jobPosition: interviewData.jobPosition,
    jobDesc: interviewData.jobDesc?.substring(0, 50) + "...",
    jobExperience: interviewData.jobExperience,
    createdBy: interviewData.createdBy,
    questionsLength: interviewData.jsonMockResp?.length || 0
  });

  try {
    const mockId = uuidv4();
    console.log("Generated mockId:", mockId);

    const result = await db.insert(MockInterview).values({
      mockId: mockId,
      jsonMockResp: interviewData.jsonMockResp,
      jobPosition: interviewData.jobPosition,
      jobDesc: interviewData.jobDesc,
      jobExperience: interviewData.jobExperience,
      createdBy: interviewData.createdBy,
      createdAt: new Date()
    }).returning({ mockId: MockInterview.mockId });

    console.log("Database insert result:", result);
    console.log("========= saveInterview success =========");
    
    return { success: true, mockId: result[0].mockId };
  } catch (error) {
    console.error("========= ERROR in saveInterview =========");
    console.error("Error details:", error);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    return { success: false, error: error.message };
  }
}

export async function getInterviewDetails(mockId) {
  console.log("========= getInterviewDetails called =========");
  console.log("Getting interview for mockId:", mockId);
  
  try {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, mockId));

    console.log("Found interview:", result.length > 0);
    return { success: true, data: result[0] };
  } catch (error) {
    console.error("========= ERROR in getInterviewDetails =========");
    console.error("Error:", error);
    return { success: false, error: error.message };
  }
}

export async function saveUserAnswer(answerData) {
  console.log("========= saveUserAnswer called =========");
  console.log("Saving answer for mockId:", answerData.mockIdRef);
  
  try {
    const result = await db.insert(UserAnswer).values({
      mockIdRef: answerData.mockIdRef,
      question: answerData.question,
      correctAns: answerData.correctAns,
      userAns: answerData.userAns,
      feedback: answerData.feedback,
      rating: answerData.rating,
      userEmail: answerData.userEmail,
      createdAt: new Date()
    });

    console.log("Answer saved successfully");
    return { success: true };
  } catch (error) {
    console.error("========= ERROR in saveUserAnswer =========");
    console.error("Error:", error);
    return { success: false, error: error.message };
  }
}

export async function getUserAnswers(mockId) {
  console.log("========= getUserAnswers called =========");
  console.log("Getting answers for mockId:", mockId);
  
  try {
    const result = await db
      .select()
      .from(UserAnswer)
      .where(eq(UserAnswer.mockIdRef, mockId))
      .orderBy(UserAnswer.id);

    console.log("Found answers:", result.length);
    return { success: true, data: result };
  } catch (error) {
    console.error("========= ERROR in getUserAnswers =========");
    console.error("Error:", error);
    return { success: false, error: error.message };
  }
}

export async function getUserInterviews(userEmail) {
  console.log("========= getUserInterviews called =========");
  console.log("Fetching interviews for:", userEmail);
  
  try {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.createdBy, userEmail))
      .orderBy(MockInterview.id);

    console.log("Found interviews:", result.length);
    return { success: true, data: result };
  } catch (error) {
    console.error("========= ERROR in getUserInterviews =========");
    console.error("Error:", error);
    return { success: false, error: error.message };
  }
}
