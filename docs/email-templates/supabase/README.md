# Supabase auth email templates

Paste each file into Supabase dashboard > Authentication > Emails > Templates (switch the editor to
source/HTML), and set the subject line below. Links point at luqmah.app (`{{ .SiteURL }}`, so the
project's Site URL must be `https://luqmah.app`) and use the token_hash flow handled by
`/auth/confirm` in this repo.

| File | Supabase template | Subject | Link `type` |
| --- | --- | --- | --- |
| `confirm-signup.html` | Confirm sign up | Confirm your Luqmah email | `signup` |
| `invite.html` | Invite user | You are invited to Luqmah | `invite` |
| `magic-link.html` | Magic link or OTP | Your Luqmah sign-in link | `magiclink` |
| `change-email.html` | Change email address | Confirm your new Luqmah email | `email_change` |
| `reset-password.html` | Reset password | Reset your Luqmah password | `recovery` |
| `reauthentication.html` | Reauthentication | Your Luqmah confirmation code | none (shows `{{ .Token }}`) |

Every link has this shape:

```
{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=<type>
```

Variables used: `{{ .SiteURL }}`, `{{ .TokenHash }}`, `{{ .Token }}`, `{{ .Email }}` and
`{{ .NewEmail }}` (change email only). Checked against supabase.com/docs/guides/auth/auth-email-templates
and the `EmailOtpType` union in the installed `@supabase/auth-js` 2.119.0
(`signup | invite | magiclink | recovery | email_change | email`).

Sender: set custom SMTP (Resend) with sender name `Luqmah` and address `noreply@reply.luqmah.app`.

The HTML is generated from one layout; keep the files in sync by hand if one changes (table layout,
inline styles only, 600px max, Arial/Helvetica, Ink text on the Persimmon button).
