import { injectNetworkHook } from "./injector";
import { setupMessageListener } from "./messageRouter";

injectNetworkHook();
setupMessageListener();
