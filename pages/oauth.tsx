import * as Server from '@common/server';

// NOTE(@jimmylee)
// The browser only ever sees a redirect. Returning the decrypted value, even
// in a page that forwards at once, let anyone use this route to decrypt text
// of their choosing, so a value is used only when it is a working API key.
export default function OAuthPage() {
  return null;
}

export async function getServerSideProps({ query, res }) {
  const sessionKey = await Server.readSignInToken(query.key);

  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (sessionKey) {
    res.setHeader('Set-Cookie', `gardening_session=${sessionKey}; Path=/; Secure; SameSite=Lax`);
  }

  return { redirect: { permanent: false, destination: '/' } };
}
