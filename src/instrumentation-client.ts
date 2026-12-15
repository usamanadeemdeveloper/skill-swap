import { config } from "zod";

// Zod normally tests whether it may generate code. Our security policy blocks that, so switch it off before any schema loads.
config({ jitless: true });
