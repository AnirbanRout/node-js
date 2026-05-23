export const register = () => {
  return `
        <h2>Registration Page</h2>
        <form action="/submit" method="post">
            <input type="text" name="username" id="" placeholder="username" />
            <input type="password" name="password" id="" />
            <input type="submit" value="Register" />
        </form>
        `;
};
