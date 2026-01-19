export const EMAIL_TYPES = [
  "invite_team_member",
  "invite_team_member_reset_password",
  "itinerary_share_email",
  "proposal_itinerary_share_email",
  "client_query_email",
  "supplier_query_email",
  "voucher_query_email",
  "payment_link_billings_email",
];

export const INVITE_TEAM_MEMBER_BODY = (temporaryPassword) => `
      <p>
        <strong>Temporary Password:</strong> <span style="font-size:1.2em; color:#333;">${temporaryPassword}</span>
      </p>
      <p>
        For security reasons, please log in and reset your password as soon as possible.
      </p>
      <p>
        <a href="${process.env.SERVER_URI}/users/login" style="background-color:#4caf50; color:#fff; padding:10px 20px; text-decoration:none; border-radius:4px;">Login Here</a>
      </p>
    `;

export const INVITE_TEAM_MEMBER_RESET_PASSWORD_BODY = (temporaryPassword) => `
       <p>
         Your password has been successfully resetted.
       </p>
       <p>
         <strong>Temporary Password:</strong> <span style="font-size:1.2em; color:#333;">${temporaryPassword}</span>
       </p>
       <p>
         For security reasons, please log in and reset your password as soon as possible.
       </p>
     `;

export const ITINERARY_SHARE_EMAIL_BODY = (
  itineraryLink,
  message,
  name,
  email
) => `
    <table align="center" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 8px; padding: 20px;">
      <tr>
        <td style="color: #555; font-size: 14px; padding-top: 15px;">
          <p>Click the button above to explore your trip details, costs, and inclusions. If you'd like to make changes or confirm, simply reply to this email.</p>
          <p style="margin-top: 20px;">Warm regards,<br><strong>${name}</strong><br>${itineraryLink}</p>
        </td>
      </tr>
      <tr>
       <td style="color: #555; font-size: 14px; padding-top: 15px;">
       ${message}
       </td> 
      </tr>

      <tr>
        <td style="border-top: 1px solid #ddd; padding-top: 10px; text-align: center; font-size: 12px; color: #888;">
          <p>This email was sent from ${email}</p>
        </td>
      </tr>
    </table>
  `;

export const PAYMENT_LINK_EMAIL_BODY = (linkUrl) => `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <p style="text-align: center; margin: 30px 0;">
        <a href="${linkUrl}" 
           style="background-color: #008CBA; color: white; padding: 14px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;" 
           target="_blank" 
           rel="noopener noreferrer">
           Pay Now
        </a>
      </p>
      <p>If the button above doesn't work, copy and paste the following URL into your browser:</p>
      <p><a href="${linkUrl}" target="_blank" rel="noopener noreferrer">${linkUrl}</a></p>
    </div>
  `;
