const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
    host:"smtp.gmail.com",
    port:587,
    secure:false,
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
});

const sendOtpEmail = async (email,otp,type)=>{
    try {
        const title = type === "account_verification"?"verify your account" : "Event Booking Verification";

        const msg = type === "account_verification" ? "Please use the following OTP to verification your new Account" : "Please use the following OTP to verify and confirm your event booking"

        await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to:email,
        subject: "Your OTP Code",
        html:`
        <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f8; padding: 40px 0;">
          <div style="max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
            
            <div style="background: linear-gradient(135deg, #4f46e5, #6366f1); padding: 28px 32px;">
              <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 600;">${title}</h1>
            </div>

            <div style="padding: 32px;">
              <p style="color: #374151; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
                ${msg}
              </p>

              <div style="background: #f4f6f8; border-radius: 8px; padding: 18px; text-align: center; margin-bottom: 24px;">
                <span style="font-size: 32px; letter-spacing: 8px; font-weight: 700; color: #4f46e5;">
                  ${otp}
                </span>
              </div>

              <p style="color: #6b7280; font-size: 13px; line-height: 1.5; margin: 0;">
                This code will expire in 10 minutes. If you didn't request this, you can safely ignore this email.
              </p>
            </div>

            <div style="background: #f9fafb; padding: 16px 32px; text-align: center;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                &copy; ${new Date().getFullYear()} Your Company Name. All rights reserved.
              </p>
            </div>

          </div>
        </div>`
    })
    } catch (error) {
        console.log(error);
        return error;
    }
}

const sendBookingEmail = async (userEmail,userName,eventTitle)=>{
    try {
        
        await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to:userEmail,
        subject: `Booking Confirmed ${eventTitle}`,
        html:`
            <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f8; padding: 40px 0;">
              <div style="max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
                
                <div style="background: linear-gradient(135deg, #10b981, #34d399); padding: 28px 32px;">
                  <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 600;">Booking Confirmed 🎉</h1>
                </div>

                <div style="padding: 32px;">
                  <p style="color: #374151; font-size: 15px; line-height: 1.6; margin: 0 0 20px;">
                    Hi <strong>${userName}</strong>,
                  </p>
                  <p style="color: #374151; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
                    Your booking for the event below has been successfully confirmed.
                  </p>

                  <div style="background: #f4f6f8; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
                    <p style="color: #6b7280; font-size: 12px; margin: 0 0 6px; text-transform: uppercase; letter-spacing: 0.5px;">
                      Event
                    </p>
                    <p style="color: #111827; font-size: 18px; font-weight: 700; margin: 0;">
                      ${eventTitle}
                    </p>
                  </div>

                  <p style="color: #6b7280; font-size: 13px; line-height: 1.5; margin: 0;">
                    We look forward to seeing you there. If you have any questions about this booking, feel free to reply to this email.
                  </p>
                </div>

                <div style="background: #f9fafb; padding: 16px 32px; text-align: center;">
                  <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                    &copy; ${new Date().getFullYear()} Your Company Name. All rights reserved.
                  </p>
                </div>

              </div>
            </div>`
    })
    } catch (error) {
        console.log(error);
        return error;
    }
}


module.exports = {
    sendOtpEmail,
    sendBookingEmail
}
