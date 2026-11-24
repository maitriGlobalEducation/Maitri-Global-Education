import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import Lead from "@/models/Lead";
import { connectDB } from "@/lib/mongodb";

type LeadType = "contact" | "scholarship" | "event";

interface CreateLeadBody {
  type: LeadType;
  firstName?: string;
  lastName?: string;
  email?: string;
  mobile?: string;
  country?: string;

  message?: string;
  termsAccepted?: boolean;
  marketingConsent?: boolean;
  profilingConsent?: boolean;

  sourceId?: string;
  sourceTitle?: string;
  applicationData?: Record<string, unknown>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    if (!isRecord(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid request data." },
        { status: 400 },
      );
    }

    const data = body as unknown as CreateLeadBody;

    // Validate lead type
    const allowedTypes: LeadType[] = ["contact", "scholarship", "event"];

    if (!allowedTypes.includes(data.type)) {
      return NextResponse.json(
        { success: false, message: "Invalid lead type." },
        { status: 400 },
      );
    }

    // Extract common fields from the request or applicationData

    const applicationData = isRecord(data.applicationData)
      ? data.applicationData
      : {};

    const getApplicationValue = (...keys: string[]): string => {
      const normalizedKeys = keys.map((key) => key.toLowerCase());

      for (const [key, value] of Object.entries(applicationData)) {
        if (
          normalizedKeys.includes(key.toLowerCase()) &&
          typeof value === "string" &&
          value.trim()
        ) {
          return value.trim();
        }
      }

      return "";
    };

    const firstName =
      typeof data.firstName === "string"
        ? data.firstName.trim()
        : getApplicationValue("firstName", "firstname", "first_name");

    const lastName =
      typeof data.lastName === "string"
        ? data.lastName.trim()
        : getApplicationValue("lastName", "lastname", "last_name");

    const email = (
      typeof data.email === "string"
        ? data.email.trim()
        : getApplicationValue("email", "emailAddress", "email_address")
    ).toLowerCase();

    const mobile =
      typeof data.mobile === "string" && data.mobile.trim()
        ? data.mobile.trim()
        : getApplicationValue(
            "mobile",
            "phone",
            "phoneNumber",
            "mobileNumber",
            "phone_number",
            "mobile_number",
            "contactNumber",
            "contact_number",
          );

    const country =
      typeof data.country === "string"
        ? data.country.trim()
        : getApplicationValue("country");

    if (!firstName || !lastName || !email || !mobile || !country) {
      return NextResponse.json(
        {
          success: false,
          message: `Please provide your ${firstName}, ${lastName}, ${email}, ${mobile}, ${country}.`,
        },
        { status: 400 },
      );
    }

    if (firstName.length > 100 || lastName.length > 100) {
      return NextResponse.json(
        { success: false, message: "Name is too long." },
        { status: 400 },
      );
    }

    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (mobile.length > 30) {
      return NextResponse.json(
        { success: false, message: "Mobile number is too long." },
        { status: 400 },
      );
    }

    // Contact-specific validation
    if (data.type === "contact") {
      if (!data.message?.trim()) {
        return NextResponse.json(
          { success: false, message: "Please enter your message." },
          { status: 400 },
        );
      }

      if (!data.termsAccepted) {
        return NextResponse.json(
          {
            success: false,
            message: "Please accept the terms to continue.",
          },
          { status: 400 },
        );
      }

      if (data.message.trim().length > 10000) {
        return NextResponse.json(
          { success: false, message: "Your message is too long." },
          { status: 400 },
        );
      }
    }

    // Scholarship / Event-specific validation
    if (data.type === "scholarship" || data.type === "event") {
      if (!data.sourceId || !mongoose.isValidObjectId(data.sourceId)) {
        return NextResponse.json(
          { success: false, message: "Invalid application reference." },
          { status: 400 },
        );
      }

      if (
        !data.sourceTitle?.trim() ||
        data.sourceTitle.trim().length > 200 ||
        !isRecord(data.applicationData)
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Application information is incomplete or invalid.",
          },
          { status: 400 },
        );
      }
    }

    await connectDB();

    const lead = await Lead.create({
      type: data.type,

      // Common information
      firstName,
      lastName,
      email,
      mobile,
      country,

      // Contact-specific information
      ...(data.type === "contact" && {
        message: data.message?.trim(),
        termsAccepted: data.termsAccepted === true,
        marketingConsent: data.marketingConsent === true,
        profilingConsent: data.profilingConsent === true,
      }),

      // Scholarship / Event-specific information
      ...(data.type === "scholarship" || data.type === "event"
        ? {
            sourceId: data.sourceId,
            sourceTitle: data.sourceTitle?.trim(),
            applicationData,
          }
        : {}),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your information has been submitted successfully.",
        leadId: lead._id,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Lead submission error:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { success: false, message: "Invalid request body." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 },
    );
  }
}
