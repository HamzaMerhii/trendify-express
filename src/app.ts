import express from "express";
import userRoutes from "./routes/user.routes";
import categoryRoutes from "./routes/category.routes";
import brandRoutes from "./routes/brand.routes";
import itemRoutes from "./routes/item.routes";
import customerRoutes from "./routes/customer.routes";
import orderRoutes from "./routes/order.routes";
import permissionRoutes from "./routes/permission.routes";
import errorHandler from "./middlewares/error.middleware";
const app = express();

app.use(express.json()); //built-in middleware that parses incoming JSON request bodies
app.use("/api/users", userRoutes); //mounts all user-related routes under the /api/users base path.
app.use("/api/category", categoryRoutes);
app.use("/api/brand", brandRoutes);
app.use("/api/item", itemRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/permission", permissionRoutes);
app.use(errorHandler); //this registers a global error-handling middleware

export default app;
