import { supabase } from "@/lib/supabase";
import Colors from "@/services/Colors";

import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function Index() {
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    const checkUser = async()=> {
      try {
     const {data:{session}} = await supabase.auth.getSession();
     const user = session?.user;
        if (!user?.email) return;
      } catch (error) {
         console.log("Java Backend Error:", error.response?.data || error.message);
      }finally{
          setLoading(false);
      }
    }

    checkUser();
  }, [])

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  return <View style={styles.container} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
