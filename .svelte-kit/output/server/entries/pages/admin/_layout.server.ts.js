import { redirect } from "@sveltejs/kit";
const load = async ({ locals, url }) => {
  if (url.pathname === "/admin/login") {
    return { admin: null };
  }
  if (!locals.admin) {
    throw redirect(302, "/admin/login");
  }
  return {
    admin: locals.admin
  };
};
export {
  load
};
