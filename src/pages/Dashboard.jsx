import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setUser(data.user);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      try {
        listener?.subscription?.unsubscribe?.();
      } catch (err) {}
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <div style={{padding:20}}>
      <h2>Dashboard</h2>
      <p>Signed in as: {user?.email}</p>
      <button onClick={signOut}>Sign out</button>

      <section style={{marginTop:20}}>
        <h3>Your print jobs</h3>
        <p>Job list and upload flow will be implemented next.</p>
      </section>
    </div>
  );
}
