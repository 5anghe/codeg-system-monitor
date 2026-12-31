"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);

// node_modules/@spacering-net/codeg-extension/dist/errors.js
var ErrorCode = {
  ParseError: -32700,
  InvalidRequest: -32600,
  MethodNotFound: -32601,
  InvalidParams: -32602,
  InternalError: -32603,
  CapabilityDenied: -32001,
  NotFound: -32002,
  Conflict: -32003,
  Unavailable: -32004,
  Timeout: -32005,
  RateLimited: -32006,
  InvalidState: -32007
};
var ERROR_CODE_NAMES = {
  [-32700]: "parse_error",
  [-32600]: "invalid_request",
  [-32601]: "method_not_found",
  [-32602]: "invalid_params",
  [-32603]: "internal_error",
  [-32001]: "capability_denied",
  [-32002]: "not_found",
  [-32003]: "conflict",
  [-32004]: "unavailable",
  [-32005]: "timeout",
  [-32006]: "rate_limited",
  [-32007]: "invalid_state"
};
var CodegError = class _CodegError extends Error {
  /** The JSON-RPC error code: one of {@link ErrorCode}, or any other number. */
  code;
  /** Extra detail sent with the error. */
  data;
  constructor(code, message, data) {
    super(message);
    this.name = "CodegError";
    this.code = code;
    this.data = data;
  }
  /** The wire name of the code (`invalid_state`), or `error` for an unknown code. */
  get codeName() {
    return ERROR_CODE_NAMES[this.code] ?? "error";
  }
  /** Whether this error has the given code. */
  is(code) {
    return this.code === code;
  }
  /** The JSON-RPC error object for this error. */
  toJSON() {
    return this.data === void 0 ? { code: this.code, message: this.message } : { code: this.code, message: this.message, data: this.data };
  }
  /** Builds an error from a JSON-RPC error object. */
  static fromJSON(error) {
    return new _CodegError(error.code, error.message, error.data);
  }
};

// node_modules/@spacering-net/codeg-extension/dist/generated/meta.js
var API_VERSION = { major: 1, minor: 7 };
var HOST_METHODS = [
  {
    name: "conversations/list",
    kind: "request",
    summary: "Lists conversations, most recently updated first, a page at a time.",
    capability: "conversations:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "conversations/get",
    kind: "request",
    summary: "Reads one conversation.",
    capability: "conversations:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "conversations/messages",
    kind: "request",
    summary: "Reads a conversation's messages, newest page first.",
    capability: "conversations:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "conversations/create",
    kind: "request",
    summary: "Creates a conversation in a workspace folder, without sending anything yet.",
    capability: "conversations:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "conversations/sendPrompt",
    kind: "request",
    summary: "Sends a prompt to a conversation's agent, starting its session if needed.",
    capability: "conversations:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "conversations/cancel",
    kind: "request",
    summary: "Cancels the turn a conversation's agent is running.",
    capability: "conversations:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "permissions/respond",
    kind: "request",
    summary: "Answers a pending permission request, under the same rules as the permission hook.",
    capability: "permissions:respond",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "folders/list",
    kind: "request",
    summary: "Lists the workspace folders open in Codeg.",
    capability: "folders:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "folders/get",
    kind: "request",
    summary: "Reads one workspace folder.",
    capability: "folders:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "git/status",
    kind: "request",
    summary: "Lists the changed and untracked files of a folder's git work tree.",
    capability: "folders:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "git/head",
    kind: "request",
    summary: "Reads a folder's git HEAD: the current branch, or the detached commit.",
    capability: "folders:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "tasks/list",
    kind: "request",
    summary: "Lists board tasks, a page at a time.",
    capability: "tasks:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "tasks/get",
    kind: "request",
    summary: "Reads one board task.",
    capability: "tasks:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "tasks/create",
    kind: "request",
    summary: "Creates a board task in the to-do column.",
    capability: "tasks:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "tasks/start",
    kind: "request",
    summary: "Queues a to-do task to run.",
    capability: "tasks:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "tasks/cancel",
    kind: "request",
    summary: "Cancels a queued or running task.",
    capability: "tasks:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "tasks/addNote",
    kind: "request",
    summary: "Adds a note for the next run of a task waiting to run again.",
    capability: "tasks:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "automations/list",
    kind: "request",
    summary: "Lists automations.",
    capability: "automations:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "automations/create",
    kind: "request",
    summary: "Creates an automation that sends a prompt on a schedule or when run by hand.",
    capability: "automations:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "automations/runNow",
    kind: "request",
    summary: "Runs an automation now, outside its schedule.",
    capability: "automations:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "notify/system",
    kind: "request",
    summary: "Shows a desktop notification (a toast on a server backend).",
    capability: "notify",
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "notify/toast",
    kind: "request",
    summary: "Shows a toast in the Codeg windows.",
    capability: "notify",
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "notify/channel",
    kind: "request",
    summary: "Sends a message to one of the user's configured IM channels.",
    capability: "notify",
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "ui/openPanel",
    kind: "request",
    summary: "Opens one of the extension's panels in the Codeg windows.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "ui/panelPost",
    kind: "notification",
    summary: "Replaces a declarative panel's spec and/or writes into its state.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "ui/statusBar",
    kind: "notification",
    summary: "Sets one of the extension's status bar items.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "ui/navBadge",
    kind: "notification",
    summary: "Sets the count badge of the extension's sidebar navigation entry.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "storage/get",
    kind: "request",
    summary: "Reads a value from the extension's key-value storage.",
    capability: null,
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "storage/set",
    kind: "request",
    summary: "Writes a value to the extension's key-value storage.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "storage/delete",
    kind: "request",
    summary: "Deletes a value from the extension's key-value storage.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "storage/keys",
    kind: "request",
    summary: "Lists the keys of the extension's key-value storage.",
    capability: null,
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "settings/get",
    kind: "request",
    summary: "Reads the extension's settings, as the user set them in its settings form.",
    capability: null,
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: true,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "secrets/get",
    kind: "request",
    summary: "Reads a secret from the extension's secret store.",
    capability: null,
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "secrets/set",
    kind: "request",
    summary: "Writes a secret to the extension's secret store.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "secrets/delete",
    kind: "request",
    summary: "Deletes a secret from the extension's secret store.",
    capability: null,
    sideEffects: true,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "agents/list",
    kind: "request",
    summary: "Lists the agents Codeg can run, with the models it knows for them.",
    capability: "agents:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "usage/summary",
    kind: "request",
    summary: "Sums the token usage recorded in a time range.",
    capability: "usage:read",
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: false,
    surfaces: ["process", "frame"],
    since: 0
  },
  {
    name: "log",
    kind: "notification",
    summary: "Writes a line to the extension's log (also kept by Codeg's own log).",
    capability: null,
    sideEffects: false,
    allowedInHook: true,
    allowedInMigration: true,
    surfaces: ["process"],
    since: 0
  },
  {
    name: "conversations/appendTimelineItem",
    kind: "request",
    summary: "Adds one of the extension's own items to a conversation's timeline, or replaces its data.",
    capability: "timeline:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 1
  },
  {
    name: "conversations/removeTimelineItem",
    kind: "request",
    summary: "Removes one of the extension's own items from a conversation's timeline.",
    capability: "timeline:write",
    sideEffects: true,
    allowedInHook: false,
    allowedInMigration: false,
    surfaces: ["process"],
    since: 1
  }
];
var PROTOCOL = {
  jsonrpc: "2.0",
  framing: "ndjson",
  /** Largest JSON text of one message, without the line break. */
  maxMessageBytes: 4194304
};
var HOOKS = [
  { event: "session.open.before", capability: "hooks:session" },
  { event: "prompt.before", capability: "hooks:prompt" },
  { event: "permission.request", capability: "hooks:permission" },
  { event: "hostTool.before", capability: "hooks:hostTool" },
  { event: "worktree.create.before", capability: "hooks:workspace" },
  { event: "workspace.open.before", capability: "hooks:workspace" },
  { event: "conversation.create.before", capability: "hooks:workspace" }
];
var EVENTS = [
  { event: "session.started", capability: "events:session" },
  { event: "session.closed", capability: "events:session" },
  { event: "session.error", capability: "events:session" },
  { event: "turn.completed", capability: "events:turn" },
  { event: "tool.called", capability: "events:tool" },
  { event: "tool.updated", capability: "events:tool" },
  { event: "permission.requested", capability: "events:permission" },
  { event: "permission.resolved", capability: "events:permission" },
  { event: "task.changed", capability: "events:task" },
  { event: "automation.run.started", capability: "events:automation" },
  { event: "automation.run.finished", capability: "events:automation" },
  { event: "git.committed", capability: "events:git" },
  { event: "git.pushed", capability: "events:git" },
  { event: "conversation.changed", capability: "events:conversation" },
  { event: "workspace.opened", capability: "events:workspace" },
  { event: "workspace.closed", capability: "events:workspace" },
  { event: "workspace.archived", capability: "events:workspace" },
  { event: "worktree.created", capability: "events:workspace" },
  { event: "worktree.archived", capability: "events:workspace" },
  { event: "conversation.created", capability: "events:workspace" }
];

// node_modules/@spacering-net/codeg-extension/dist/internal/hook-scope.js
var import_node_async_hooks = require("node:async_hooks");
var storage = new import_node_async_hooks.AsyncLocalStorage();
async function runInHookScope(hookRun, fn) {
  const scope = { hookRun, active: true };
  try {
    return await storage.run(scope, fn);
  } finally {
    scope.active = false;
  }
}
function inHookScope() {
  return storage.getStore()?.active === true;
}
function currentHookRun() {
  const scope = storage.getStore();
  return scope?.active === true ? scope.hookRun : void 0;
}

// node_modules/@spacering-net/codeg-extension/dist/internal/rpc.js
var MAX_REMEMBERED_CANCELS = 1024;
var CANCEL_REQUEST = "$/cancelRequest";
var UnparsableMessage = class {
  reason;
  constructor(reason2) {
    this.reason = reason2;
  }
};
function idKey(id) {
  return typeof id === "number" ? `n:${id}` : `s:${id}`;
}
function isRequestId(value) {
  return typeof value === "string" || typeof value === "number" && Number.isSafeInteger(value);
}
function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function abortReason(signal) {
  if (signal.reason !== void 0)
    return signal.reason;
  const error = new Error("the call was aborted");
  error.name = "AbortError";
  return error;
}
function toExtError(error) {
  if (error instanceof CodegError)
    return error.toJSON();
  const message = error instanceof Error ? error.message : typeof error === "string" ? error : "the handler failed";
  return { code: ErrorCode.InternalError, message: message || "internal error" };
}
var JsonRpcConnection = class {
  channel;
  maxMessageBytes;
  onProtocolError;
  nextId = 1;
  pending = /* @__PURE__ */ new Map();
  /** Ids this side cancelled, whose late answers are dropped silently. */
  cancelled = /* @__PURE__ */ new Set();
  /** Incoming requests still being handled, by id. */
  incoming = /* @__PURE__ */ new Map();
  requestHandlers = /* @__PURE__ */ new Map();
  notificationHandlers = /* @__PURE__ */ new Map();
  closeListeners = [];
  closedWith;
  constructor(channel, options) {
    this.channel = channel;
    this.maxMessageBytes = options?.maxMessageBytes ?? PROTOCOL.maxMessageBytes;
    this.onProtocolError = options?.onProtocolError ?? (() => void 0);
    channel.onMessage((message) => this.receive(message));
    channel.onClose(() => this.close({
      code: ErrorCode.Unavailable,
      message: "the connection closed"
    }));
  }
  /** Whether the connection was closed. */
  get closed() {
    return this.closedWith !== void 0;
  }
  /**
   * Sends a request and waits for its answer; `options.signal` cancels it.
   * `hookRun` tags it with the `hook/run` it is made on behalf of.
   */
  request(method, params, options, hookRun) {
    const signal = options?.signal;
    if (signal?.aborted)
      return Promise.reject(abortReason(signal));
    if (this.closedWith !== void 0) {
      return Promise.reject(CodegError.fromJSON(this.closedWith));
    }
    const id = this.nextId++;
    const key = idKey(id);
    return new Promise((resolve, reject) => {
      let timer;
      const giveUp = (error) => {
        if (!this.pending.has(key))
          return;
        this.pending.delete(key);
        entry.cleanup();
        this.cancelled.add(key);
        if (this.cancelled.size > MAX_REMEMBERED_CANCELS) {
          const oldest = this.cancelled.values().next().value;
          if (oldest !== void 0)
            this.cancelled.delete(oldest);
        }
        try {
          this.notify(CANCEL_REQUEST, { id });
        } catch (cancelError) {
          this.onProtocolError(cancelError);
        }
        reject(error);
      };
      const onAbort = () => {
        if (signal !== void 0)
          giveUp(abortReason(signal));
      };
      const entry = {
        method,
        resolve,
        reject,
        cleanup: () => {
          if (timer !== void 0)
            clearTimeout(timer);
          signal?.removeEventListener("abort", onAbort);
        }
      };
      this.pending.set(key, entry);
      const message = { jsonrpc: "2.0", id, method };
      if (params !== void 0)
        message.params = params;
      if (hookRun !== void 0)
        message.hookRun = hookRun;
      signal?.addEventListener("abort", onAbort, { once: true });
      const timeoutMs = options?.timeoutMs;
      if (timeoutMs !== void 0) {
        timer = setTimeout(() => {
          giveUp(new CodegError(ErrorCode.Timeout, `\`${method}\` got no answer within ${timeoutMs} ms`));
        }, timeoutMs);
      }
      const failed = (error) => {
        if (this.pending.get(key) === entry) {
          this.pending.delete(key);
          entry.cleanup();
          reject(error);
        }
      };
      try {
        this.write(message, failed);
      } catch (error) {
        failed(error);
      }
    });
  }
  /** Sends a notification. */
  notify(method, params) {
    if (this.closedWith !== void 0) {
      throw CodegError.fromJSON(this.closedWith);
    }
    this.write(params === void 0 ? { jsonrpc: "2.0", method } : { jsonrpc: "2.0", method, params });
  }
  /** Handles a request method (one handler per method). */
  onRequest(method, handler) {
    this.requestHandlers.set(method, handler);
  }
  /** Handles a notification method (one handler per method). */
  onNotification(method, handler) {
    this.notificationHandlers.set(method, handler);
  }
  /** Called once when the connection closes (either side). */
  onClose(listener) {
    if (this.closedWith !== void 0)
      listener();
    else
      this.closeListeners.push(listener);
  }
  /** Answers every request still waiting with `error` and closes the channel. */
  close(error) {
    if (this.closedWith !== void 0)
      return;
    const reason2 = error ?? {
      code: ErrorCode.Unavailable,
      message: "the connection closed"
    };
    this.closedWith = reason2;
    const pending = [...this.pending.values()];
    this.pending.clear();
    for (const entry of pending) {
      entry.cleanup();
      entry.reject(CodegError.fromJSON(reason2));
    }
    for (const controller of this.incoming.values()) {
      controller.abort(CodegError.fromJSON(reason2));
    }
    this.incoming.clear();
    try {
      this.channel.close();
    } catch (closeError) {
      this.onProtocolError(closeError);
    }
    for (const listener of this.closeListeners.splice(0)) {
      try {
        listener();
      } catch (listenerError) {
        this.onProtocolError(listenerError);
      }
    }
  }
  // -------------------------------------------------------------------------
  /**
   * Checks the size and hands the message to the channel. A channel that
   * fails the write later is reported, and told to `onFailure` when given.
   */
  write(message, onFailure) {
    checkMessageSize(message, this.maxMessageBytes);
    const sent = this.channel.send(message);
    Promise.resolve(sent).catch((error) => {
      this.onProtocolError(error);
      onFailure?.(error);
    });
  }
  receive(raw) {
    if (this.closedWith !== void 0)
      return;
    if (raw instanceof UnparsableMessage) {
      this.respondError(null, {
        code: ErrorCode.ParseError,
        message: `not JSON: ${raw.reason}`
      });
      return;
    }
    if (!isObject(raw)) {
      this.respondError(null, {
        code: ErrorCode.InvalidRequest,
        message: "a message must be a JSON object"
      });
      return;
    }
    if ("method" in raw) {
      this.receiveCall(raw);
    } else if ("result" in raw || "error" in raw) {
      this.receiveResponse(raw);
    } else {
      this.respondError(null, {
        code: ErrorCode.InvalidRequest,
        message: "a message needs `method`, `result` or `error`"
      });
    }
  }
  receiveCall(raw) {
    const hasId = "id" in raw && raw.id !== null && raw.id !== void 0;
    const readableId = hasId && isRequestId(raw.id) ? raw.id : null;
    if (raw.jsonrpc !== PROTOCOL.jsonrpc) {
      this.invalid(hasId, readableId, '`jsonrpc` must be "2.0"');
      return;
    }
    if (typeof raw.method !== "string") {
      this.invalid(hasId, readableId, "`method` must be a string");
      return;
    }
    if (!hasId) {
      if ("id" in raw && raw.id === null) {
        this.respondError(null, {
          code: ErrorCode.InvalidRequest,
          message: "a request's `id` must not be null"
        });
        return;
      }
      this.receiveNotification(raw.method, raw.params);
      return;
    }
    if (readableId === null) {
      this.respondError(null, {
        code: ErrorCode.InvalidRequest,
        message: "`id` must be an integer or a string"
      });
      return;
    }
    const hookRun = isRequestId(raw.hookRun) ? raw.hookRun : void 0;
    void this.receiveRequest(readableId, raw.method, raw.params, hookRun);
  }
  /** A malformed call: answered when it has a request id, reported otherwise. */
  invalid(hasId, id, message) {
    if (hasId) {
      this.respondError(id, { code: ErrorCode.InvalidRequest, message });
    } else {
      this.onProtocolError(new CodegError(ErrorCode.InvalidRequest, message));
    }
  }
  receiveNotification(method, params) {
    if (method === CANCEL_REQUEST) {
      const id = isObject(params) ? params.id : void 0;
      if (isRequestId(id)) {
        this.incoming.get(idKey(id))?.abort(new CodegError(ErrorCode.Timeout, "the request was cancelled"));
      }
      return;
    }
    const handler = this.notificationHandlers.get(method);
    if (handler === void 0)
      return;
    try {
      const done = handler(params);
      Promise.resolve(done).catch((error) => this.onProtocolError(error));
    } catch (error) {
      this.onProtocolError(error);
    }
  }
  async receiveRequest(id, method, params, hookRun) {
    const key = idKey(id);
    if (this.incoming.has(key)) {
      this.respondError(id, {
        code: ErrorCode.InvalidRequest,
        message: `request id ${JSON.stringify(id)} is already in use`
      });
      return;
    }
    const handler = this.requestHandlers.get(method);
    if (handler === void 0) {
      this.respondError(id, {
        code: ErrorCode.MethodNotFound,
        message: `unknown method \`${method}\``
      });
      return;
    }
    const controller = new AbortController();
    this.incoming.set(key, controller);
    let outcome;
    try {
      const result = await handler(params, controller.signal, hookRun === void 0 ? { id } : { id, hookRun });
      outcome = { ok: true, result: result === void 0 ? null : result };
    } catch (error) {
      outcome = { ok: false, error: toExtError(error) };
    }
    if (this.incoming.get(key) !== controller)
      return;
    this.incoming.delete(key);
    if (outcome.ok) {
      try {
        this.write({ jsonrpc: "2.0", id, result: outcome.result });
      } catch (error) {
        this.respondError(id, toExtError(error));
      }
    } else {
      this.respondError(id, outcome.error);
    }
  }
  receiveResponse(raw) {
    const id = raw.id;
    if (!isRequestId(id)) {
      this.onProtocolError(new CodegError(ErrorCode.InvalidRequest, `a response without a usable id: ${safeStringify(raw.error ?? raw.result)}`));
      return;
    }
    const key = idKey(id);
    const entry = this.pending.get(key);
    if (entry === void 0) {
      if (!this.cancelled.delete(key)) {
        this.onProtocolError(new CodegError(ErrorCode.InvalidRequest, `a response to id ${JSON.stringify(id)}, which is not waiting`));
      }
      return;
    }
    this.pending.delete(key);
    entry.cleanup();
    if ("error" in raw && raw.error !== void 0) {
      entry.reject(CodegError.fromJSON(readError(raw.error)));
    } else {
      entry.resolve(raw.result === void 0 ? null : raw.result);
    }
  }
  respondError(id, error) {
    if (this.closedWith !== void 0)
      return;
    try {
      this.write({ jsonrpc: "2.0", id, error });
    } catch (writeError) {
      this.onProtocolError(writeError);
    }
  }
};
function readError(value) {
  if (isObject(value) && typeof value.code === "number") {
    const message = typeof value.message === "string" ? value.message : "";
    return "data" in value && value.data !== void 0 ? { code: value.code, message, data: value.data } : { code: value.code, message };
  }
  return {
    code: ErrorCode.InternalError,
    message: `malformed error object: ${safeStringify(value)}`
  };
}
function safeStringify(value) {
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}
function utf8Length(text) {
  let bytes = 0;
  for (let i = 0; i < text.length; i++) {
    const unit = text.charCodeAt(i);
    if (unit < 128)
      bytes += 1;
    else if (unit < 2048)
      bytes += 2;
    else if (unit >= 55296 && unit <= 56319 && i + 1 < text.length) {
      const next = text.charCodeAt(i + 1);
      if (next >= 56320 && next <= 57343) {
        bytes += 4;
        i++;
      } else {
        bytes += 3;
      }
    } else
      bytes += 3;
  }
  return bytes;
}
function serialize(message, maxBytes) {
  let text;
  try {
    text = JSON.stringify(message);
  } catch (error) {
    throw new CodegError(ErrorCode.InternalError, `a protocol message could not be serialized: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (text === void 0) {
    throw new CodegError(ErrorCode.InternalError, "a protocol message could not be serialized");
  }
  if (text.length * 3 > maxBytes) {
    const size = utf8Length(text);
    if (size > maxBytes) {
      throw new CodegError(ErrorCode.InvalidRequest, `a protocol message of ${size} bytes exceeds the ${maxBytes}-byte limit`, { size, limit: maxBytes });
    }
  }
  return text;
}
function checkMessageSize(message, maxBytes) {
  serialize(message, maxBytes);
}
var LineDecoder = class {
  maxBytes;
  onTooLarge;
  parts = [];
  buffered = 0;
  /** Whether the rest of an oversized line is being skipped. */
  skipping = false;
  encoder = new TextEncoder();
  decoder = new TextDecoder();
  /**
   * `onTooLarge` is called once per oversized line, with the bytes seen
   * before giving up on it.
   */
  constructor(maxBytes, onTooLarge) {
    this.maxBytes = maxBytes;
    this.onTooLarge = onTooLarge ?? (() => void 0);
  }
  /** Feeds a chunk; returns the complete lines it finished. */
  push(chunk) {
    const bytes = typeof chunk === "string" ? this.encoder.encode(chunk) : chunk;
    const lines = [];
    let start = 0;
    while (start < bytes.length) {
      const newline = bytes.indexOf(10, start);
      const complete = newline !== -1;
      const end = complete ? newline : bytes.length;
      const part = bytes.subarray(start, end);
      start = complete ? newline + 1 : bytes.length;
      if (this.skipping) {
        if (complete)
          this.skipping = false;
        continue;
      }
      if (this.buffered + part.length > this.maxBytes + 1) {
        const seen = this.buffered + part.length;
        this.parts = [];
        this.buffered = 0;
        this.onTooLarge(seen);
        if (!complete)
          this.skipping = true;
        continue;
      }
      if (part.length > 0) {
        this.parts.push(new Uint8Array(part));
        this.buffered += part.length;
      }
      if (complete) {
        const line = this.takeLine();
        if (line !== void 0)
          lines.push(line);
      }
    }
    return lines;
  }
  /** The rest at end of stream, if any. */
  finish() {
    if (this.skipping) {
      this.skipping = false;
      return void 0;
    }
    return this.takeLine();
  }
  takeLine() {
    const parts = this.parts;
    const total = this.buffered;
    this.parts = [];
    this.buffered = 0;
    let line = new Uint8Array(total);
    let offset = 0;
    for (const part of parts) {
      line.set(part, offset);
      offset += part.length;
    }
    if (line.length > 0 && line[line.length - 1] === 13) {
      line = line.subarray(0, line.length - 1);
    }
    if (line.length > this.maxBytes) {
      this.onTooLarge(line.length);
      return void 0;
    }
    const text = this.decoder.decode(line);
    return text.trim() === "" ? void 0 : text;
  }
};
function encodeLine(message) {
  return serialize(message, PROTOCOL.maxMessageBytes);
}

// node_modules/@spacering-net/codeg-extension/dist/internal/stdio.js
function lineChannel(transport, options) {
  const onProtocolError = options?.onProtocolError ?? (() => void 0);
  const closeListeners = [];
  let closed = false;
  const markClosed = () => {
    if (closed)
      return;
    closed = true;
    for (const listener of closeListeners.splice(0))
      listener();
  };
  const pump = async (receiver) => {
    try {
      for await (const line of transport.lines) {
        if (closed)
          break;
        if (line.trim() === "")
          continue;
        if (line.length * 3 > PROTOCOL.maxMessageBytes && utf8Length(line) > PROTOCOL.maxMessageBytes) {
          onProtocolError(new CodegError(ErrorCode.InvalidRequest, `skipped a protocol line over the ${PROTOCOL.maxMessageBytes}-byte limit`));
          continue;
        }
        let value;
        try {
          value = JSON.parse(line);
        } catch (error) {
          value = new UnparsableMessage(error instanceof Error ? error.message : String(error));
        }
        receiver(value);
      }
    } catch (error) {
      onProtocolError(error);
    }
    markClosed();
  };
  return {
    send(message) {
      if (closed) {
        throw new CodegError(ErrorCode.Unavailable, "the transport is closed");
      }
      return transport.write(encodeLine(message));
    },
    onMessage(receiver) {
      void Promise.resolve().then(() => pump(receiver));
    },
    onClose(listener) {
      if (closed)
        listener();
      else
        closeListeners.push(listener);
    },
    close() {
      if (closed)
        return;
      try {
        transport.close();
      } finally {
        markClosed();
      }
    }
  };
}
function stdioTransport(onProtocolError) {
  const stdin = process.stdin;
  const stdout = process.stdout;
  const decoder = new LineDecoder(PROTOCOL.maxMessageBytes, (size) => {
    onProtocolError?.(new CodegError(ErrorCode.InvalidRequest, `skipped a protocol line of ${size}+ bytes, over the ${PROTOCOL.maxMessageBytes}-byte limit`));
  });
  async function* lines() {
    for await (const chunk of stdin) {
      yield* decoder.push(chunk);
    }
    const rest = decoder.finish();
    if (rest !== void 0)
      yield rest;
  }
  return {
    lines: lines(),
    write(line) {
      return new Promise((resolve, reject) => {
        stdout.write(`${line}
`, (error) => {
          if (error)
            reject(error);
          else
            resolve();
        });
      });
    },
    close() {
      stdin.pause();
      stdin.unref?.();
    }
  };
}

// node_modules/@spacering-net/codeg-extension/dist/internal/runtime.js
var METHOD_SPECS = new Map(HOST_METHODS.map((spec) => [spec.name, spec]));
var HOOK_EVENTS = new Set(HOOKS.map((hook) => hook.event));
var EVENT_NAMES = new Set(EVENTS.map((event) => event.event));
var CONTRIB_KINDS = /* @__PURE__ */ new Set([
  "toolRender",
  "slashCommand",
  "attachmentSearch",
  "attachmentResolve",
  "workspaceBadges",
  "newWorkspaceOptions",
  "newWorkspaceApply",
  "usageReport"
]);
function contribKey(kind, id) {
  return `${kind}\0${id}`;
}
var latestParams;
function isObject2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function deferred() {
  let resolveFn;
  let rejectFn;
  const promise = new Promise((resolve, reject) => {
    resolveFn = resolve;
    rejectFn = reject;
  });
  promise.catch(() => void 0);
  return {
    promise,
    resolve: () => resolveFn?.(),
    reject: (error) => rejectFn?.(error)
  };
}
var registrationTokens = /* @__PURE__ */ new WeakMap();
function register(map, key, value) {
  let tokens = registrationTokens.get(map);
  if (tokens === void 0) {
    tokens = /* @__PURE__ */ new Map();
    registrationTokens.set(map, tokens);
  }
  const owners = tokens;
  const token = {};
  map.set(key, value);
  owners.set(key, token);
  let disposed = false;
  return {
    dispose() {
      if (disposed)
        return;
      disposed = true;
      if (owners.get(key) === token) {
        owners.delete(key);
        map.delete(key);
      }
    }
  };
}
function describeValue(value) {
  if (Array.isArray(value))
    return "an array";
  if (value === null)
    return "null";
  return `a ${typeof value}`;
}
function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}
var ACTIVATE_STALL_MS = 5e3;
function createRuntime(definition, connection, options) {
  const report = options?.onUnhandledError ?? ((error) => {
    console.error(error);
  });
  let phase = "new";
  let params;
  let codeg;
  let shutdownRequested = false;
  const hooks = /* @__PURE__ */ new Map();
  const events = /* @__PURE__ */ new Map();
  const commands = /* @__PURE__ */ new Map();
  const panels = /* @__PURE__ */ new Map();
  const tools = /* @__PURE__ */ new Map();
  const contribs = /* @__PURE__ */ new Map();
  const settingsListeners = /* @__PURE__ */ new Set();
  const localeListeners = /* @__PURE__ */ new Set();
  let currentLocale = "";
  const initialStatusBar = /* @__PURE__ */ new Map();
  const initialNavBadges = /* @__PURE__ */ new Map();
  const buffered = [];
  const ready = deferred();
  const done = deferred();
  const inflightEvents = /* @__PURE__ */ new Set();
  const stop2 = () => {
    phase = "stopped";
    ready.reject(new CodegError(ErrorCode.Unavailable, "the extension is stopping"));
    done.resolve();
  };
  connection.onClose(stop2);
  const refusal = (spec) => {
    if (params?.mode === "migrate" && !spec.allowedInMigration) {
      return new CodegError(ErrorCode.InvalidState, `\`${spec.name}\` cannot be called while the extension migrates its settings`);
    }
    if (!spec.surfaces.includes("process")) {
      return new CodegError(ErrorCode.MethodNotFound, `\`${spec.name}\` cannot be called from the extension's process`);
    }
    if (!spec.allowedInHook && inHookScope()) {
      return new CodegError(ErrorCode.InvalidState, `\`${spec.name}\` cannot be called while handling a hook; return the hook result first, then call it`);
    }
    return void 0;
  };
  const hostCall = (method, callParams, callOptions) => {
    const spec = METHOD_SPECS.get(method);
    if (spec === void 0 || spec.kind !== "request") {
      return Promise.reject(new CodegError(ErrorCode.MethodNotFound, `\`${method}\` is not a host API request`));
    }
    const refused = refusal(spec);
    if (refused !== void 0)
      return Promise.reject(refused);
    const hookRun = currentHookRun();
    switch (phase) {
      case "new":
      case "activating":
      case "answered":
        return waitForHandshake(method, callOptions).then((deadline) => {
          if (deadline === void 0) {
            return connection.request(method, callParams ?? {}, callOptions, hookRun);
          }
          const left = deadline - Date.now();
          if (left <= 0) {
            throw queuedTimeoutError(method, callOptions?.timeoutMs);
          }
          return connection.request(method, callParams ?? {}, { ...callOptions, timeoutMs: left }, hookRun);
        });
      case "ready":
        return connection.request(method, callParams ?? {}, callOptions, hookRun);
      case "stopped":
        return Promise.reject(new CodegError(ErrorCode.Unavailable, "the extension is stopping"));
    }
  };
  const waiting = /* @__PURE__ */ new Set();
  ready.promise.then(() => {
    for (const entry of [...waiting])
      entry.release();
  }, (error) => {
    for (const entry of [...waiting])
      entry.fail(error);
  });
  let activateStartedAt = 0;
  let stallTimer;
  let stalled = false;
  const stallError = () => new CodegError(ErrorCode.InvalidState, `activate has run for ${ACTIVATE_STALL_MS} ms with host requests waiting: Codeg serves host requests once the handshake is complete, so do not await them in activate`);
  const armStallTimer = () => {
    if (stallTimer !== void 0 || phase !== "activating")
      return;
    const left = activateStartedAt + ACTIVATE_STALL_MS - Date.now();
    stallTimer = setTimeout(() => {
      if (phase !== "activating")
        return;
      stalled = true;
      const error = stallError();
      for (const entry of [...waiting])
        entry.fail(error);
    }, Math.max(0, left));
  };
  const queuedTimeoutError = (method, timeoutMs) => new CodegError(ErrorCode.Timeout, `\`${method}\` got no answer within ${timeoutMs ?? 0} ms`);
  const waitForHandshake = (method, callOptions) => {
    if (phase === "activating" && stalled) {
      return Promise.reject(stallError());
    }
    const signal = callOptions?.signal;
    if (signal?.aborted)
      return Promise.reject(abortReason(signal));
    const timeoutMs = callOptions?.timeoutMs;
    const deadline = timeoutMs === void 0 ? void 0 : Date.now() + timeoutMs;
    return new Promise((resolve, reject) => {
      let timer;
      const settle = () => {
        waiting.delete(entry);
        if (timer !== void 0)
          clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
      };
      const entry = {
        release() {
          settle();
          if (deadline !== void 0 && deadline - Date.now() <= 0) {
            reject(queuedTimeoutError(method, timeoutMs));
            return;
          }
          resolve(deadline);
        },
        fail(error) {
          settle();
          reject(error);
        }
      };
      const onAbort = () => {
        if (signal !== void 0)
          entry.fail(abortReason(signal));
      };
      waiting.add(entry);
      signal?.addEventListener("abort", onAbort, { once: true });
      if (timeoutMs !== void 0) {
        timer = setTimeout(() => {
          entry.fail(queuedTimeoutError(method, timeoutMs));
        }, timeoutMs);
      }
      armStallTimer();
    });
  };
  const hostNotify = (method, notifyParams) => {
    const spec = METHOD_SPECS.get(method);
    if (spec === void 0 || spec.kind !== "notification") {
      throw new CodegError(ErrorCode.MethodNotFound, `\`${method}\` is not a host API notification`);
    }
    const refused = refusal(spec);
    if (refused !== void 0)
      throw refused;
    if (phase === "stopped" || connection.closed)
      return;
    if (phase === "new" || phase === "activating") {
      if (method === "ui/statusBar") {
        const item = notifyParams;
        initialStatusBar.set(item.id, item);
        return;
      }
      if (method === "ui/navBadge") {
        const badge = notifyParams;
        initialNavBadges.set(badge.panel, badge);
        return;
      }
    }
    if (phase !== "ready") {
      buffered.push({ method, params: notifyParams });
      return;
    }
    connection.notify(method, notifyParams);
  };
  const sdkLog = (level, message, data) => {
    try {
      hostNotify("log", data === void 0 ? { level, message } : { level, message, data });
    } catch (error) {
      report(error);
    }
  };
  const noteLateRegistration = (what, id) => {
    if (phase === "answered" || phase === "ready") {
      sdkLog("warn", `${what} \`${id}\` was registered after activate returned; Codeg only sends what was registered during activate`);
    }
  };
  const buildCodeg = (init) => {
    const namespaces = {};
    for (const spec of HOST_METHODS) {
      const name = spec.name;
      const slash = name.indexOf("/");
      if (slash < 0)
        continue;
      const namespace = name.slice(0, slash);
      const member = name.slice(slash + 1);
      const table = namespaces[namespace] ?? {};
      namespaces[namespace] = table;
      table[member] = spec.kind === "request" ? (callParams, callOptions) => hostCall(name, callParams, callOptions) : (notifyParams) => hostNotify(name, notifyParams ?? {});
    }
    const hostApi = namespaces;
    const settingsApi = namespaces["settings"] ?? {};
    const logAt = (level) => (message, data) => hostNotify("log", data === void 0 ? { level, message } : { level, message, data });
    const log = Object.assign((logParams) => hostNotify("log", logParams), {
      error: logAt("error"),
      warn: logAt("warn"),
      info: logAt("info"),
      debug: logAt("debug"),
      trace: logAt("trace")
    });
    return {
      ...hostApi,
      extension: Object.freeze({ ...init.extension }),
      api: Object.freeze({ ...init.api }),
      codegVersion: init.codegVersion,
      get locale() {
        return currentLocale;
      },
      onDidChangeLocale(listener) {
        const entry = { listener };
        localeListeners.add(entry);
        return {
          dispose() {
            localeListeners.delete(entry);
          }
        };
      },
      platform: init.platform,
      mode: init.mode,
      grantedCapabilities: Object.freeze([...init.grantedCapabilities]),
      hooks: {
        on(event, handler) {
          if (!HOOK_EVENTS.has(event)) {
            throw new CodegError(ErrorCode.InvalidParams, `Codeg has no hook \`${String(event)}\``);
          }
          noteLateRegistration("the hook", event);
          return register(hooks, event, handler);
        }
      },
      events: {
        on(event, handler) {
          if (!EVENT_NAMES.has(event)) {
            throw new CodegError(ErrorCode.InvalidParams, `Codeg has no event \`${String(event)}\``);
          }
          noteLateRegistration("the event", event);
          const entry = { handler };
          let set = events.get(event);
          if (set === void 0) {
            set = /* @__PURE__ */ new Set();
            events.set(event, set);
          }
          set.add(entry);
          const owner = set;
          let disposed = false;
          return {
            dispose() {
              if (disposed)
                return;
              disposed = true;
              owner.delete(entry);
              if (owner.size === 0 && events.get(event) === owner) {
                events.delete(event);
              }
            }
          };
        }
      },
      commands: {
        register(id, handler) {
          noteLateRegistration("the command", id);
          return register(commands, id, handler);
        }
      },
      panels: {
        handle(panel, nameOrHandlers, handler) {
          const entries = typeof nameOrHandlers === "string" ? handler === void 0 ? [] : [[nameOrHandlers, handler]] : Object.entries(nameOrHandlers);
          if (entries.length === 0) {
            throw new CodegError(ErrorCode.InvalidParams, `panels.handle(${JSON.stringify(panel)}, \u2026) needs a handler`);
          }
          noteLateRegistration("the panel", panel);
          let table = panels.get(panel);
          if (table === void 0) {
            table = /* @__PURE__ */ new Map();
            panels.set(panel, table);
          }
          const owner = table;
          const registrations = entries.map(([name, fn]) => register(owner, name, fn));
          return {
            dispose() {
              for (const registration of registrations)
                registration.dispose();
              if (owner.size === 0 && panels.get(panel) === owner) {
                panels.delete(panel);
              }
            }
          };
        },
        post(panel, update) {
          hostNotify("ui/panelPost", { ...update, panel });
        }
      },
      tools: {
        handle(id, handler) {
          noteLateRegistration("the tool", id);
          return register(tools, id, handler);
        }
      },
      contrib: {
        handle(kind, id, handler) {
          if (!CONTRIB_KINDS.has(kind)) {
            throw new CodegError(ErrorCode.InvalidParams, `Codeg has no mount point request kind \`${String(kind)}\``);
          }
          return register(contribs, contribKey(kind, id), handler);
        }
      },
      statusBar: {
        set(id, item) {
          hostNotify("ui/statusBar", { ...item, id });
        }
      },
      nav: {
        setBadge(panel, count, tone) {
          hostNotify("ui/navBadge", tone === void 0 ? { panel, count } : { panel, count, tone });
        }
      },
      settings: {
        get: settingsApi.get,
        initial: Object.freeze({ ...init.settings }),
        onDidChange(listener) {
          const entry = { listener };
          settingsListeners.add(entry);
          return {
            dispose() {
              settingsListeners.delete(entry);
            }
          };
        }
      },
      log,
      has(method) {
        const spec = METHOD_SPECS.get(method);
        if (spec === void 0 || !spec.surfaces.includes("process")) {
          return false;
        }
        return init.api.major === API_VERSION.major && spec.since <= init.api.minor;
      },
      call(method, callParams, callOptions) {
        return hostCall(method, callParams, callOptions);
      },
      // After `...hostApi`: the `notify/*` methods, callable by name too.
      notify: Object.assign((method, notifyParams) => hostNotify(method, notifyParams), namespaces["notify"] ?? {})
    };
  };
  const handlersSnapshot = () => {
    const handlers = {};
    if (commands.size > 0)
      handlers.commands = [...commands.keys()];
    const panelIds = [...panels].filter(([, table]) => table.size > 0).map(([id]) => id);
    if (panelIds.length > 0)
      handlers.panels = panelIds;
    if (hooks.size > 0)
      handlers.hooks = [...hooks.keys()];
    const eventNames = [...events].filter(([, set]) => set.size > 0).map(([name]) => name);
    if (eventNames.length > 0)
      handlers.events = eventNames;
    if (tools.size > 0)
      handlers.tools = [...tools.keys()];
    return handlers;
  };
  const initialize = async (init) => {
    if (phase !== "new") {
      throw new CodegError(ErrorCode.InvalidRequest, "`initialize` was already received");
    }
    if (!isObject2(init) || !isObject2(init.api) || !isObject2(init.extension) || !Array.isArray(init.grantedCapabilities)) {
      throw new CodegError(ErrorCode.InvalidParams, "`initialize` needs api, extension, grantedCapabilities, settings, locale, platform and mode");
    }
    const normalized = {
      ...init,
      settings: isObject2(init.settings) ? init.settings : {}
    };
    params = normalized;
    latestParams = Object.freeze({ ...normalized });
    currentLocale = normalized.locale;
    const built = buildCodeg(normalized);
    codeg = built;
    if (normalized.mode === "migrate") {
      phase = "answered";
      return { handlers: {}, hookScopedCalls: true };
    }
    phase = "activating";
    activateStartedAt = Date.now();
    try {
      await definition.activate(built);
    } catch (error) {
      phase = "stopped";
      ready.reject(new CodegError(ErrorCode.Unavailable, "the extension failed to activate"));
      throw error;
    } finally {
      if (stallTimer !== void 0)
        clearTimeout(stallTimer);
    }
    if (phase !== "activating") {
      throw new CodegError(ErrorCode.Unavailable, "the extension is stopping");
    }
    phase = "answered";
    const result = {
      handlers: handlersSnapshot(),
      hookScopedCalls: true
    };
    if (initialStatusBar.size > 0) {
      result.statusBar = [...initialStatusBar.values()];
    }
    if (initialNavBadges.size > 0) {
      result.navBadges = [...initialNavBadges.values()];
    }
    return result;
  };
  connection.onRequest("initialize", (raw) => initialize(raw));
  connection.onNotification("initialized", () => {
    if (phase !== "answered")
      return;
    phase = "ready";
    for (const { method, params: notifyParams } of buffered.splice(0)) {
      try {
        connection.notify(method, notifyParams);
      } catch (error) {
        report(error);
      }
    }
    ready.resolve();
  });
  const requireReady = (method) => {
    if (phase !== "ready" && phase !== "answered") {
      throw new CodegError(ErrorCode.InvalidState, `\`${method}\` arrived before the handshake completed`);
    }
  };
  const requireNormal = (method) => {
    requireReady(method);
    if (params?.mode === "migrate") {
      throw new CodegError(ErrorCode.InvalidState, `\`${method}\` is not served while the extension migrates its settings`);
    }
  };
  connection.onRequest("hook/run", async (raw, signal, request) => {
    requireNormal("hook/run");
    if (!isObject2(raw) || typeof raw.event !== "string") {
      throw new CodegError(ErrorCode.InvalidParams, "`hook/run` needs {event, payload}");
    }
    const event = raw.event;
    if (!HOOK_EVENTS.has(event)) {
      throw new CodegError(ErrorCode.InvalidParams, `Codeg has no hook \`${event}\``);
    }
    const hookEvent = event;
    const payload = raw.payload;
    const handler = hooks.get(hookEvent);
    if (handler === void 0)
      return null;
    const output = await runInHookScope(request.id, () => handler(payload, { signal, event: hookEvent }));
    const normalized = normalizeHookOutput(event, output);
    if (normalized.dropped.length > 0) {
      sdkLog("warn", `the \`${event}\` handler returned fields the hook does not take; they were dropped: ${normalized.dropped.join(", ")}`, { hook: event, dropped: normalized.dropped });
    }
    return normalized.output;
  });
  connection.onRequest("command/invoke", async (raw, signal) => {
    requireNormal("command/invoke");
    if (!isObject2(raw) || typeof raw.id !== "string") {
      throw new CodegError(ErrorCode.InvalidParams, "`command/invoke` needs {id, args?}");
    }
    const id = raw.id;
    const handler = commands.get(id);
    if (handler === void 0) {
      throw new CodegError(ErrorCode.NotFound, `no handler is registered for command \`${id}\``);
    }
    return handler(raw.args, { signal, command: id });
  });
  connection.onRequest("panel/request", async (raw, signal) => {
    requireNormal("panel/request");
    if (!isObject2(raw) || typeof raw.panel !== "string" || typeof raw.name !== "string") {
      throw new CodegError(ErrorCode.InvalidParams, "`panel/request` needs {panel, name, input?, context?}");
    }
    const panel = raw.panel;
    const name = raw.name;
    const handler = panels.get(panel)?.get(name);
    if (handler === void 0) {
      throw new CodegError(ErrorCode.NotFound, `no handler is registered for request \`${name}\` of panel \`${panel}\``);
    }
    const where = isObject2(raw.context) ? raw.context : {};
    return handler(raw.input, { signal, panel, name, where });
  });
  connection.onRequest("tool/call", async (raw, signal) => {
    requireNormal("tool/call");
    if (!isObject2(raw) || typeof raw.tool !== "string") {
      throw new CodegError(ErrorCode.InvalidParams, "`tool/call` needs {tool, input, conversationId?}");
    }
    const tool = raw.tool;
    const handler = tools.get(tool);
    if (handler === void 0) {
      throw new CodegError(ErrorCode.NotFound, `no handler is registered for tool \`${tool}\``);
    }
    const conversationId = typeof raw.conversationId === "string" ? raw.conversationId : void 0;
    return handler(raw.input, { signal, tool, conversationId });
  });
  connection.onRequest("contrib/request", async (raw, signal) => {
    requireNormal("contrib/request");
    if (!isObject2(raw) || typeof raw.kind !== "string" || typeof raw.id !== "string") {
      throw new CodegError(ErrorCode.InvalidParams, "`contrib/request` needs {kind, id, input?}");
    }
    const kind = raw.kind;
    const id = raw.id;
    const handler = contribs.get(contribKey(kind, id));
    if (handler === void 0) {
      throw new CodegError(ErrorCode.NotFound, `no handler is registered for \`${kind}\` of \`${id}\``);
    }
    const input = raw.input === void 0 && kind === "usageReport" ? {} : raw.input;
    if (!isObject2(input)) {
      throw new CodegError(ErrorCode.InvalidParams, `\`contrib/request\` \`${kind}\` needs an input object`);
    }
    return handler(input, { signal, kind, id });
  });
  connection.onRequest("settings/migrate", async (raw, signal) => {
    requireReady("settings/migrate");
    const init = params;
    if (init === void 0 || init.mode !== "migrate") {
      throw new CodegError(ErrorCode.InvalidState, "`settings/migrate` is only served in migrate mode");
    }
    if (!isObject2(raw) || !isObject2(raw.value)) {
      throw new CodegError(ErrorCode.InvalidParams, "`settings/migrate` needs {fromVersion, value, setSecretKeys?}");
    }
    const migrate = definition.migrateSettings;
    if (migrate === void 0) {
      throw new CodegError(ErrorCode.MethodNotFound, "the extension defines no migrateSettings");
    }
    const migrateParams = raw;
    const built = codeg;
    if (built === void 0) {
      throw new CodegError(ErrorCode.InvalidState, "`settings/migrate` arrived before the handshake completed");
    }
    const migrateCodeg = Object.freeze({
      log: built.log,
      settings: Object.freeze({ get: built.settings.get })
    });
    const value = await migrate(migrateParams, {
      signal,
      codeg: migrateCodeg
    });
    if (!isObject2(value)) {
      throw new CodegError(ErrorCode.InternalError, `migrateSettings returned ${describeValue(value)}; it returns the migrated values as an object`);
    }
    const secretKeys = /* @__PURE__ */ new Set([
      ...Array.isArray(init.secretSettingKeys) ? init.secretSettingKeys : [],
      ...init.setSecretKeys ?? [],
      ...Array.isArray(migrateParams.setSecretKeys) ? migrateParams.setSecretKeys : []
    ]);
    const secrets = Object.keys(value).filter((key) => secretKeys.has(key));
    if (secrets.length > 0) {
      throw new CodegError(ErrorCode.InternalError, `migrateSettings returned secret settings (${secrets.join(", ")}); secret settings are never migrated, leave them out`, { secretKeys: secrets });
    }
    return { value };
  });
  connection.onRequest("shutdown", async () => {
    shutdownRequested = true;
    if (definition.deactivate !== void 0 && params?.mode !== "migrate") {
      await definition.deactivate();
    }
    return {};
  });
  connection.onNotification("event/deliver", (raw) => {
    if (phase !== "ready" || params?.mode === "migrate")
      return;
    if (!isObject2(raw) || typeof raw.event !== "string") {
      report(new CodegError(ErrorCode.InvalidParams, "`event/deliver` needs {event, payload}"));
      return;
    }
    const event = raw.event;
    const payload = raw.payload;
    const set = events.get(event);
    if (set === void 0)
      return;
    for (const { handler } of [...set]) {
      const delivery = (async () => {
        try {
          await handler(payload, event);
        } catch (error) {
          sdkLog("error", `the \`${event}\` handler failed: ${errorMessage(error)}`);
        }
      })();
      inflightEvents.add(delivery);
      void delivery.finally(() => inflightEvents.delete(delivery));
    }
  });
  connection.onNotification("locale/changed", (raw) => {
    if (!isObject2(raw) || typeof raw.locale !== "string" || raw.locale === "") {
      report(new CodegError(ErrorCode.InvalidParams, "`locale/changed` needs {locale}"));
      return;
    }
    if (raw.locale === currentLocale)
      return;
    currentLocale = raw.locale;
    const failed = (error) => {
      sdkLog("error", `an onDidChangeLocale listener failed: ${errorMessage(error)}`);
    };
    for (const { listener } of [...localeListeners]) {
      try {
        const returned = listener(currentLocale);
        if (returned instanceof Promise)
          returned.catch(failed);
      } catch (error) {
        failed(error);
      }
    }
  });
  connection.onNotification("settings/changed", (raw) => {
    if (!isObject2(raw) || !isObject2(raw.values)) {
      report(new CodegError(ErrorCode.InvalidParams, "`settings/changed` needs {values}"));
      return;
    }
    const values = { values: raw.values };
    const failed = (error) => {
      sdkLog("error", `a settings.onDidChange listener failed: ${errorMessage(error)}`);
    };
    for (const { listener } of [...settingsListeners]) {
      try {
        const returned = listener(values);
        if (returned instanceof Promise)
          returned.catch(failed);
      } catch (error) {
        failed(error);
      }
    }
  });
  connection.onNotification("exit", () => {
    stop2();
    connection.close();
  });
  return {
    get codeg() {
      return codeg;
    },
    initialize,
    done: done.promise,
    get shutdownRequested() {
      return shutdownRequested;
    },
    async settled() {
      while (inflightEvents.size > 0) {
        await Promise.all([...inflightEvents]);
      }
    }
  };
}
async function runOverStdio(definition, options) {
  const report = options?.onUnhandledError ?? ((error) => {
    console.error(error);
  });
  const ownTransport = options?.transport === void 0;
  const transport = options?.transport ?? stdioTransport(report);
  const channel = lineChannel(transport, { onProtocolError: report });
  const connection = new JsonRpcConnection(channel, {
    onProtocolError: report
  });
  const runtime = createRuntime(definition, connection, options);
  await runtime.done;
  connection.close();
  if (ownTransport && typeof process !== "undefined") {
    await new Promise((resolve) => {
      process.stdout.write("", () => resolve());
    });
    process.exit(runtime.shutdownRequested ? 0 : 1);
  }
}
var isStringOrNull = (value) => value === null || typeof value === "string";
var isStringArray = (value) => Array.isArray(value) && value.every((entry) => typeof entry === "string");
var isStringMap = (value) => isObject2(value) && Object.values(value).every((entry) => typeof entry === "string");
var isDeny = (value) => value === null || isObject2(value) && (value.reason === void 0 || typeof value.reason === "string");
var isMcpList = (value) => Array.isArray(value) && value.every((entry) => isObject2(entry) && typeof entry.id === "string" && (entry.enabled === void 0 || entry.enabled === null || typeof entry.enabled === "boolean") && (entry.env === void 0 || isStringMap(entry.env)));
var isAppendList = (value) => Array.isArray(value) && value.every((entry) => isObject2(entry) && typeof entry.text === "string" && (entry.visible === void 0 || typeof entry.visible === "boolean"));
var PERMISSION_DECISIONS = /* @__PURE__ */ new Set([
  "allow_once",
  "allow_always",
  "reject_once",
  "reject_always",
  "ask"
]);
var isDecision = (value) => typeof value === "string" && PERMISSION_DECISIONS.has(value);
var HOOK_OUTPUT_FIELDS = {
  "session.open.before": {
    env: isStringMap,
    mcp: isMcpList,
    instructions: isStringArray,
    deny: isDeny
  },
  "prompt.before": {
    replace: isStringOrNull,
    removeAttachments: isStringArray,
    append: isAppendList,
    deny: isDeny
  },
  "permission.request": {
    decision: isDecision,
    reason: isStringOrNull
  },
  "hostTool.before": {
    deny: isDeny
  }
};
function normalizeHookOutput(event, output) {
  if (!Object.hasOwn(HOOK_OUTPUT_FIELDS, event)) {
    throw new CodegError(ErrorCode.InvalidParams, `Codeg has no hook \`${event}\``);
  }
  const fields = HOOK_OUTPUT_FIELDS[event] ?? {};
  if (output === void 0 || output === null) {
    return { output: null, dropped: [] };
  }
  if (!isObject2(output)) {
    throw new CodegError(ErrorCode.InternalError, `the \`${event}\` handler returned ${describeValue(output)}; a hook handler returns its output object, or nothing`);
  }
  const kept = {};
  const dropped = [];
  const invalid = [];
  for (const [key, value] of Object.entries(output)) {
    if (value === void 0)
      continue;
    const check = Object.hasOwn(fields, key) ? fields[key] : void 0;
    if (check === void 0) {
      dropped.push(key);
    } else if (!check(value)) {
      invalid.push(key);
    } else {
      kept[key] = value;
    }
  }
  if (invalid.length > 0) {
    throw new CodegError(ErrorCode.InternalError, `the \`${event}\` handler returned an invalid ${invalid.join(", ")}`, { hook: event, invalid });
  }
  return { output: kept, dropped };
}

// node_modules/@spacering-net/codeg-extension/dist/extension.js
var EXTENSION_ID_ENV = "CODEG_EXTENSION_ID";
function defineExtension(definition) {
  const extension = {
    definition,
    run: (options) => runOverStdio(definition, options)
  };
  if (!startedOnStdio && runsAsExtensionProcess()) {
    startedOnStdio = true;
    extension.run().catch((error) => {
      console.error(error);
      process.exit(1);
    });
  }
  return extension;
}
var startedOnStdio = false;
function runsAsExtensionProcess() {
  if (typeof process === "undefined" || typeof process.env !== "object") {
    return false;
  }
  const id = process.env[EXTENSION_ID_ENV];
  return id !== void 0 && id !== "";
}

// src/monitor.js
var import_node_child_process = require("node:child_process");
var import_node_util = require("node:util");
var import_promises = require("node:fs/promises");
var import_node_os = require("node:os");
var execute = (0, import_node_util.promisify)(import_node_child_process.execFile);
var TEXT = {
  en: {
    gone: "That process has ended already",
    stopped: "{name} was stopped",
    still: "{name} is still running. Force to stop it if it does not end by itself.",
    refused: "{name} could not be stopped: {why}",
    codeg: "Codeg runs in this process",
    first: "All others run under this process",
    row: "CPU {cpu} \xB7 Memory {memory}",
    failed: "Could not read the load of this computer: {why}"
  },
  "zh-CN": {
    gone: "\u8FD9\u4E2A\u8FDB\u7A0B\u5DF2\u7ECF\u7ED3\u675F",
    stopped: "\u5DF2\u505C\u6B62 {name}",
    still: "{name} \u8FD8\u5728\u8FD0\u884C\u3002\u5982\u679C\u5B83\u4E00\u76F4\u4E0D\u9000\u51FA\uFF0C\u53EF\u4EE5\u5F3A\u5236\u505C\u6B62\u3002",
    refused: "\u65E0\u6CD5\u505C\u6B62 {name}\uFF1A{why}",
    codeg: "Codeg \u5728\u8FD9\u4E2A\u8FDB\u7A0B\u91CC\u8FD0\u884C",
    first: "\u5176\u4ED6\u8FDB\u7A0B\u90FD\u5728\u5B83\u4E4B\u4E0B\u8FD0\u884C",
    row: "CPU {cpu} \xB7 \u5185\u5B58 {memory}",
    failed: "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u7535\u8111\u7684\u72B6\u6001\uFF1A{why}"
  }
};
var PORTS_FOR_MS = 12e3;
var MOST_POINTS = 120;
var MOST_ROWS = 60;
var SAME_START_MS = 3e3;
var words = (locale) => {
  const table = locale === "zh-CN" ? TEXT["zh-CN"] : TEXT.en;
  return (key, values = {}) => table[key].replace(/\{(\w+)\}/g, (_all, name) => String(values[name] ?? ""));
};
var reason = (error) => String(error?.message ?? error);
var lastPart = (path) => path.split(/[/\\]/).pop() || path;
async function run(command, args, failing = false) {
  try {
    const { stdout } = await execute(command, args, {
      encoding: "utf8",
      timeout: 2e4,
      maxBuffer: 16 * 1024 * 1024,
      windowsHide: true,
      env: { ...process.env, LC_ALL: "C" }
    });
    return stdout;
  } catch (error) {
    if (failing && error instanceof Error && "code" in error && typeof error.code === "number" && "stdout" in error) {
      return String(error.stdout);
    }
    throw new Error(`${command}: ${error instanceof Error && "code" in error ? error.code : "failed"}`);
  }
}
var shell = (script) => run("/bin/sh", ["-c", script]);
async function powershell(script) {
  const head = "$ErrorActionPreference = 'SilentlyContinue'\n[Console]::OutputEncoding = [Text.Encoding]::UTF8\n";
  const text = await run("powershell.exe", ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command", head + script], true);
  return JSON.parse(text || "{}");
}
var list = (value) => Array.isArray(value) ? value : value ? [value] : [];
async function systemOf() {
  if (process.platform === "linux") return "linux";
  if (process.platform === "darwin") return "mac";
  if (process.platform === "win32") return "windows";
  throw new Error(process.platform);
}
function elapsed(text) {
  const [, days = "0", hours = "0", minutes, seconds] = /^(?:(\d+)-)?(?:(\d+):)?(\d+):(\d+)$/.exec(text) ?? [];
  return ((Number(days) * 24 + Number(hours)) * 60 + Number(minutes)) * 6e4 + Number(seconds) * 1e3;
}
function known(all, lister) {
  const byId = new Map(all.map((process2) => [process2.pid, process2]));
  const own = /* @__PURE__ */ new Set([process.pid, process.ppid]);
  if (lister) own.add(lister.pid);
  for (let next = byId.get(process.ppid); next && next.parent > 1 && !own.has(next.parent); next = byId.get(next.parent)) {
    own.add(next.parent);
  }
  return { own, processes: all.filter((process2) => process2 !== lister && (!lister || process2.parent !== lister.pid)) };
}
function readPs(text) {
  const found = [];
  for (const line of text.split("\n")) {
    const parts = /^\s*(\d+)\s+(\d+)\s+([\d.,]+)\s+(\d+)\s+([\d:-]+)\s+(.+)$/.exec(line);
    if (!parts || parts[6].includes("<defunct>")) continue;
    found.push({
      pid: Number(parts[1]),
      parent: Number(parts[2]),
      cpu: Number(parts[3].replace(",", ".")),
      memory: Number(parts[4]) * 1024,
      started: Date.now() - elapsed(parts[5]),
      name: lastPart(parts[6].trim())
    });
  }
  return found;
}
var PS = ["-axo", "pid=,ppid=,pcpu=,rss=,etime=,comm="];
async function sampleMac() {
  const [ps, io, vm, ctl, df] = await Promise.all([
    run("ps", PS),
    // Its first line is of all the time since the start, the second of the last second.
    run("iostat", ["-n", "0", "-c", "2", "-w", "1"]),
    run("vm_stat", []),
    run("sysctl", ["hw.memsize", "hw.ncpu", "kern.boottime", "vm.loadavg", "vm.swapusage"]),
    run("df", ["-kP"], true)
  ]);
  const processes = readPs(ps);
  const ioCols = io.trim().split("\n").pop()?.trim().split(/\s+/) ?? [];
  const cpuUser = Number(ioCols[0]);
  const cpuSys = Number(ioCols[1]);
  const idle = Number(ioCols[2]);
  const pageSize = Number(/page size of (\d+)/.exec(vm)?.[1] ?? 16384);
  const pages = (name) => Number(new RegExp(`^"?${name}"?:\\s+(\\d+)`, "m").exec(vm)?.[1] ?? 0);
  const value = (name) => new RegExp(`^${name}:\\s*(.*)$`, "m").exec(ctl)?.[1] ?? "";
  const swap = (name) => Number(new RegExp(`${name} = ([\\d.]+)M`).exec(value("vm.swapusage"))?.[1] ?? 0) * 1024 ** 2;
  const disks = readDf(df).filter(({ mount }) => mount === "/" || /^\/Volumes\/[^/]+$/.test(mount));
  const memApp = Math.max(0, pages("Anonymous pages") - pages("Pages purgeable")) * pageSize;
  const memWired = pages("Pages wired down") * pageSize;
  const memCompressed = pages("Pages occupied by compressor") * pageSize;
  return {
    ...known(processes, processes.find(({ name, started, parent }) => parent === process.pid && name === "ps" && Date.now() - started < 1e4)),
    load: {
      cpu: Number.isFinite(idle) ? 100 - idle : null,
      cpuUser: Number.isFinite(cpuUser) ? cpuUser : null,
      cpuSys: Number.isFinite(cpuSys) ? cpuSys : null,
      cores: Number(value("hw.ncpu")) || 1,
      // What Activity Monitor calls the memory used: of programs, of the system, and compressed.
      memory: memApp + memWired + memCompressed,
      memoryTotal: Number(value("hw.memsize")),
      memApp,
      memWired,
      memCompressed,
      swap: swap("used"),
      swapTotal: swap("total"),
      average: (value("vm.loadavg").match(/[\d.]+/g) ?? []).map(Number),
      booted: Number(/sec = (\d+)/.exec(value("kern.boottime"))?.[1] ?? 0) * 1e3,
      disks: disks.map(({ mount, total, free }) => ({ name: mount === "/" ? "/" : lastPart(mount), total, free }))
    }
  };
}
function readDf(text) {
  return text.split("\n").flatMap((line) => {
    const parts = /^(\S.*?)\s+(\d+)\s+(\d+)\s+(-?\d+)\s+\d+%\s+(\/.*)$/.exec(line);
    if (!parts || Number(parts[2]) === 0 || parts[5] !== "/" && !parts[1].startsWith("/dev/")) return [];
    return [{ device: parts[1], mount: parts[5], total: Number(parts[2]) * 1024, free: Math.max(0, Number(parts[4])) * 1024 }];
  });
}
var LINUX = `getconf PAGESIZE; getconf CLK_TCK; echo $$
echo '#stat'; grep '^cpu' /proc/stat
echo '#mem'; cat /proc/meminfo
echo '#load'; cat /proc/loadavg; grep '^btime ' /proc/stat
echo '#df'; df -kP 2>/dev/null
echo '#processes'; cat /proc/[0-9]*/stat 2>/dev/null | awk '{ p = 0; while ((k = index(substr($0, p + 1), ") ")) > 0) p += k; split(substr($0, p + 2), f, " "); print f[2], f[12] + f[13], f[20], f[22], substr($0, 1, p) }'`;
var before = null;
async function sampleLinux() {
  const text = await shell(LINUX);
  const [head, ...rest] = text.split(/^#/m);
  if (rest.length < 5) throw new Error("/proc");
  const parts = Object.fromEntries(rest.map((part) => [part.slice(0, part.indexOf("\n")), part.slice(part.indexOf("\n") + 1)]));
  const [pageSize, tick, reader] = head.trim().split("\n").map(Number);
  const now = Date.now();
  const [average, boot] = parts.load.trim().split("\n").map((line) => line.split(/\s+/).map(Number));
  const booted = boot[1] * 1e3;
  if (!booted || !tick || !pageSize) throw new Error("/proc/stat or getconf");
  const [total, ...cores] = parts.stat.trim().split("\n").map((line) => line.trim().split(/\s+/).slice(1, 9).map(Number));
  const all = total.reduce((sum, value) => sum + value, 0);
  const busy = all - total[3] - (total[4] ?? 0);
  const last = before;
  const ticks = /* @__PURE__ */ new Map();
  const processes = [];
  for (const line of parts.processes.split("\n")) {
    const found = /^(\d+) (\d+) (\d+) (\d+) (\d+) \((.*)\)$/.exec(line);
    if (!found) continue;
    const [parent, used, start, pages, pid] = found.slice(1, 6).map(Number);
    const key = `${pid}@${start}`;
    ticks.set(key, used);
    const started = booted + start / tick * 1e3;
    const earlier = last?.ticks.get(key);
    const [spent, since] = earlier === void 0 || !last ? [used, started] : [used - earlier, last.at];
    const cpu = spent / tick / Math.max(0.1, (now - since) / 1e3) * 100;
    processes.push({ pid, parent, name: found[6], cpu, memory: pages * pageSize, started });
  }
  before = { at: now, busy, all, ticks };
  const kb = (name) => Number(new RegExp(`^${name}:\\s+(\\d+)`, "m").exec(parts.mem)?.[1] ?? 0) * 1024;
  const shown = /* @__PURE__ */ new Set();
  return {
    // The kernel's own threads take no memory.
    ...known(processes.filter(({ memory }) => memory > 0), processes.find(({ pid }) => pid === reader)),
    load: {
      cpu: last && all > last.all ? (busy - last.busy) / (all - last.all) * 100 : busy / all * 100,
      cores: cores.length || 1,
      memory: kb("MemTotal") - kb("MemAvailable"),
      memoryTotal: kb("MemTotal"),
      swap: kb("SwapTotal") - kb("SwapFree"),
      swapTotal: kb("SwapTotal"),
      average: average.slice(0, 3),
      booted,
      disks: readDf(parts.df).filter(({ device, mount }) => !/^\/(etc|boot|snap)\//.test(mount) && !device.startsWith("/dev/loop") && !shown.has(device) && shown.add(device)).map(({ mount, total: whole, free }) => ({ name: mount, total: whole, free }))
    }
  };
}
var WINDOWS = `$os = Get-CimInstance Win32_OperatingSystem
$own = @(); $next = $PID
while ($next -and $own -notcontains $next) { $own += $next; $next = (Get-CimInstance Win32_Process -Filter "ProcessId=$next").ParentProcessId }
@{
  cpu = (Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'").PercentProcessorTime
  cores = [Environment]::ProcessorCount
  total = $os.TotalVisibleMemorySize; free = $os.FreePhysicalMemory
  swap = (Get-CimInstance Win32_PageFileUsage | Measure-Object CurrentUsage -Sum).Sum
  swapTotal = (Get-CimInstance Win32_PageFileUsage | Measure-Object AllocatedBaseSize -Sum).Sum
  up = ((Get-Date) - $os.LastBootUpTime).TotalSeconds
  own = $own
  disks = @(Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | ForEach-Object { @{ name = $_.DeviceID; total = $_.Size; free = $_.FreeSpace } })
  processes = @(Get-CimInstance Win32_PerfFormattedData_PerfProc_Process | Where-Object { $_.IDProcess -gt 4 } | ForEach-Object { @{ pid = $_.IDProcess; name = $_.Name; cpu = $_.PercentProcessorTime; memory = $_.WorkingSetPrivate; age = $_.ElapsedTime } })
} | ConvertTo-Json -Compress -Depth 4`;
async function sampleWindows() {
  const found = await powershell(WINDOWS);
  if (!found.total) throw new Error("powershell.exe");
  const mega = 1024 ** 2;
  return {
    own: /* @__PURE__ */ new Set([process.pid, process.ppid, ...list(found.own)]),
    processes: list(found.processes).map(({ pid, name, cpu, memory, age }) => ({
      pid,
      parent: 0,
      // The second of the same name is `node#1` there.
      name: String(name).replace(/#\d+$/, ""),
      cpu: Number(cpu),
      memory: Number(memory),
      started: Date.now() - Number(age) * 1e3
    })),
    load: {
      cpu: found.cpu === null ? null : Number(found.cpu),
      cores: found.cores,
      memory: (found.total - found.free) * 1024,
      memoryTotal: found.total * 1024,
      swap: Number(found.swap ?? 0) * mega,
      swapTotal: Number(found.swapTotal ?? 0) * mega,
      average: [],
      booted: Date.now() - found.up * 1e3,
      disks: list(found.disks).map(({ name, total, free }) => ({ name, total: Number(total), free: Number(free) }))
    }
  };
}
var points = [];
var latest = null;
function sample() {
  if (latest && Date.now() - latest.at < 2e3) return latest.sample;
  const reading = systemOf().then((on) => on === "mac" ? sampleMac() : on === "linux" ? sampleLinux() : sampleWindows()).then((found) => {
    const { cpu, memory, memoryTotal } = found.load;
    points.push({ at: Date.now(), cpu: cpu === null ? null : Math.round(Math.min(100, cpu)) / 100, memory: Math.round(memory / memoryTotal * 100) / 100 });
    if (points.length > MOST_POINTS) points.shift();
    return found;
  });
  latest = { at: Date.now(), sample: reading };
  reading.catch(() => {
    if (latest?.sample === reading) latest = null;
  });
  return reading;
}
function joined(found) {
  const ports = /* @__PURE__ */ new Map();
  for (const { port, address, pid, name } of found) {
    const key = `${port} ${pid}`;
    const entry = ports.get(key) ?? { port, addresses: [], pid, name, folder: null, line: [] };
    if (!entry.addresses.includes(address)) entry.addresses.push(address);
    ports.set(key, entry);
  }
  return [...ports.values()].sort((a, b) => a.port - b.port);
}
function place(text) {
  const at = text.lastIndexOf(":");
  return { address: text.slice(0, at).replace(/^\[|\]$/g, "").replace(/%.*$/, ""), port: Number(text.slice(at + 1)) };
}
async function portsMac() {
  const text = await run("lsof", ["-nP", "-iTCP", "-sTCP:LISTEN", "-Fpcn"], true);
  const found = [];
  let pid = 0;
  let name = "";
  for (const line of text.split("\n")) {
    if (line[0] === "p") pid = Number(line.slice(1));
    else if (line[0] === "c") name = line.slice(1);
    else if (line[0] === "n") found.push({ ...place(line.slice(1)), pid, name });
  }
  const ports = joined(found);
  const ids = [...new Set(ports.map((port) => port.pid))].join(",");
  if (!ids) return ports;
  const [folders, lines] = await Promise.all([
    run("lsof", ["-a", "-p", ids, "-d", "cwd", "-Fpn"], true),
    shell(`ps -ww -o pid=,args= -p ${ids} | cut -c1-2000`)
  ]);
  const byId = new Map(ports.map(({ pid: id }) => [id, { folder: (
    /** @type {string | null} */
    null
  ), line: (
    /** @type {string[]} */
    []
  ) }]));
  let at = 0;
  for (const line of folders.split("\n")) {
    if (line[0] === "p") at = Number(line.slice(1));
    else if (line[0] === "n" && byId.has(at)) Object.assign(byId.get(at) ?? {}, { folder: line.slice(1) });
  }
  for (const line of lines.split("\n")) {
    const parts = /^\s*(\d+)\s+(.*)$/.exec(line);
    if (parts) Object.assign(byId.get(Number(parts[1])) ?? {}, { line: parts[2].split(/\s+/) });
  }
  return ports.map((port) => ({ ...port, ...byId.get(port.pid) }));
}
var LINUX_PORTS = `{ cat /proc/net/tcp /proc/net/tcp6; ls -l /proc/[0-9]*/fd; } 2>/dev/null | awk '$4 == "0A" { print "port", $2, $10; want["socket:[" $10 "]"] = 1 } /^.proc.[0-9]/ { at = $1 } ($NF in want) { print "owner", at, $NF }'`;
function addressOf(hex) {
  if (/^0+$/.test(hex)) return "*";
  if (hex === "00000000000000000000000001000000") return "::1";
  const last = hex.slice(-8);
  if (hex.length > 8 && !/^0{16}FFFF0000/i.test(hex)) return "ipv6";
  return [6, 4, 2, 0].map((at) => parseInt(last.slice(at, at + 2), 16)).join(".");
}
async function portsLinux() {
  const sockets = (await shell(LINUX_PORTS)).split("\n").map((line) => line.split(" "));
  const owners = new Map(
    sockets.filter(([what]) => what === "owner").map(([, at, socket]) => [socket.replace(/\D/g, ""), Number(at.split("/")[2])])
  );
  const found = sockets.filter(([what]) => what === "port").map(([, at, socket]) => {
    const [address, port] = at.split(":");
    return { address: addressOf(address), port: parseInt(port, 16), pid: owners.get(socket) ?? null, name: "" };
  });
  const ports = joined(found);
  const details = /* @__PURE__ */ new Map();
  for (const pid of new Set(ports.map((p) => p.pid))) {
    if (pid === null || !Number.isSafeInteger(pid) || pid <= 0) continue;
    const folder = await (0, import_promises.readlink)(`/proc/${pid}/cwd`).catch(() => null);
    let line = [];
    const file = await (0, import_promises.open)(`/proc/${pid}/cmdline`, "r").catch(() => null);
    if (file) {
      try {
        const { buffer, bytesRead } = await file.read(Buffer.alloc(2e3), 0, 2e3, 0);
        line = buffer.toString("utf8", 0, bytesRead).split("\0").filter(Boolean);
      } catch {
      } finally {
        await file.close();
      }
    }
    details.set(pid, { folder, line });
  }
  return ports.map((port) => ({ ...port, ...details.get(port.pid) }));
}
async function portsWindows() {
  const found = await powershell(`$open = @(Get-NetTCPConnection -State Listen)
$names = @{}
foreach ($id in ($open | Select-Object -ExpandProperty OwningProcess -Unique)) { $p = Get-CimInstance Win32_Process -Filter "ProcessId=$id"; $names["$id"] = @{ name = $p.Name; line = $p.CommandLine } }
@{ ports = @($open | ForEach-Object { @{ port = $_.LocalPort; address = $_.LocalAddress; pid = $_.OwningProcess } }); names = $names } | ConvertTo-Json -Compress -Depth 4`);
  const names = found.names ?? {};
  const rows = list(found.ports).map(({ port, address, pid }) => ({
    port,
    pid,
    address: address === "0.0.0.0" || address === "::" ? "*" : address,
    name: String(names[pid]?.name ?? "").replace(/\.exe$/i, "")
  }));
  return joined(rows).map((port) => ({
    ...port,
    line: (String(names[port.pid ?? ""]?.line ?? "").slice(0, 2e3).match(/"[^"]*"|\S+/g) ?? []).map((part) => part.replace(/"/g, ""))
  }));
}
var latestPorts = null;
function portsOf() {
  if (latestPorts && Date.now() - latestPorts.at < PORTS_FOR_MS) return latestPorts.ports;
  const reading = systemOf().then((on) => on === "mac" ? portsMac() : on === "linux" ? portsLinux() : portsWindows());
  latestPorts = { at: Date.now(), ports: reading };
  reading.catch(() => {
    if (latestPorts?.ports === reading) latestPorts = null;
  });
  return reading;
}
var RUNNERS = /^(node|nodejs|bun|deno|python[\d.]*|ruby|php|perl|java|tsx|bash|sh|zsh)$/i;
var TAKES = /^(-r|--require|--import|--loader|--experimental-loader|-cp|-classpath|--class-path|-p|--module-path|-e|--eval|-c|-W|-X)$/;
function program(name, line) {
  if (!RUNNERS.test(name) || line.length < 2) return name;
  for (let index = 1; index < line.length; index += 1) {
    const part = line[index];
    if (part === "-m" || part === "-jar") return line[index + 1] ? `${name} \xB7 ${lastPart(line[index + 1])}` : name;
    if (part === "-e" || part === "-c" || part === "--eval") return name;
    if (TAKES.test(part)) index += 1;
    else if (!part.startsWith("-") && !/^(run|x|exec)$/.test(part)) return `${name} \xB7 ${lastPart(part)}`;
  }
  return name;
}
var keyOf = ({ pid, started }) => `${pid}@${Math.round(started)}`;
var toneOf = (share) => share >= 95 ? (
  /** @type {const} */
  "error"
) : share >= 85 ? (
  /** @type {const} */
  "warning"
) : (
  /** @type {const} */
  "neutral"
);
async function status(locale) {
  const { load } = await sample();
  const memory = Math.round(load.memory / load.memoryTotal * 100);
  const cpu = load.cpu === null ? "\u2014" : `${Math.round(Math.min(100, load.cpu))}%`;
  return {
    text: words(locale)("row", { cpu, memory: `${memory}%` }),
    compactText: `${cpu} \xB7 ${memory}%`,
    tone: toneOf(memory)
  };
}
function sameProcess(proc, started) {
  if (!proc) return false;
  return process.platform === "linux" ? Math.round(proc.started) === started : Math.abs(proc.started - started) < SAME_START_MS;
}
async function stop(input, locale, signal) {
  const say = words(locale);
  if (!input || typeof input !== "object" || !("pid" in input) || !("started" in input) || !("force" in input)) return { error: say("gone") };
  const { pid, started, force } = input;
  if (typeof pid !== "number" || !Number.isSafeInteger(pid) || pid < 1 || typeof started !== "number" || !Number.isSafeInteger(started) || started <= 0 || typeof force !== "boolean") return { error: say("gone") };
  if (pid === 1) return { error: say("first") };
  latest = null;
  const { processes, own } = await sample();
  if (own.has(pid)) return { error: say("codeg") };
  const found = processes.find((item) => item.pid === pid);
  if (!found || !sameProcess(found, started)) return { error: say("gone") };
  const { name } = found;
  signal.throwIfAborted();
  try {
    if (process.platform === "win32") await run("taskkill.exe", ["/PID", String(pid), ...force ? ["/F"] : []]);
    else process.kill(pid, force ? "SIGKILL" : "SIGTERM");
  } catch (err) {
    return { error: say("refused", { name, why: reason(err) }) };
  }
  latestPorts = null;
  for (let turn = 0; turn < 6; turn += 1) {
    await new Promise((resolve) => setTimeout(() => resolve(null), 400));
    latest = null;
    const now = (await sample()).processes.find((process2) => process2.pid === pid);
    if (!sameProcess(now, started)) return { notice: say("stopped", { name }) };
  }
  return { notice: say("still", { name }) };
}
async function snapshot(locale, forceFresh = false) {
  try {
    if (forceFresh) {
      latest = null;
      latestPorts = null;
    }
    const [on, { load, processes, own }, rawPorts] = await Promise.all([systemOf(), sample(), portsOf()]);
    const byId = new Map(processes.map((process2) => [process2.pid, process2]));
    const home = (0, import_node_os.homedir)();
    const short = (folder) => home && folder.startsWith(`${home}/`) ? `~${folder.slice(home.length)}` : folder;
    const portsByPid = /* @__PURE__ */ new Map();
    const serializedPorts = rawPorts.map(({ port, addresses, pid, name, folder, line }) => {
      const proc = pid === null ? void 0 : byId.get(pid);
      const label = program(proc?.name ?? name, line);
      const local = addresses.every((address) => /^(127\.|::1$|localhost$)/.test(address));
      if (pid !== null) {
        const list2 = portsByPid.get(pid) ?? [];
        if (!list2.includes(port)) list2.push(port);
        portsByPid.set(pid, list2);
      }
      return {
        id: `${port}@${proc ? keyOf(proc) : pid}`,
        port,
        addresses,
        local,
        pid,
        started: proc ? Math.round(proc.started) : null,
        program: label || "",
        folder: folder && folder !== "/" ? folder : null,
        shortFolder: folder && folder !== "/" ? short(folder) : null,
        folderName: folder && folder !== "/" ? lastPart(folder) : null,
        isOwn: pid !== null && own.has(pid),
        isInit: pid === 1,
        cpu: proc ? proc.cpu : null,
        memory: proc ? proc.memory : null
      };
    });
    const portPids = new Set(rawPorts.map((p) => p.pid).filter((pid) => pid !== null));
    const picked = /* @__PURE__ */ new Set([
      ...[...processes].sort((a, b) => b.cpu - a.cpu).slice(0, MOST_ROWS),
      ...[...processes].sort((a, b) => b.memory - a.memory).slice(0, MOST_ROWS),
      ...processes.filter((p) => portPids.has(p.pid))
    ]);
    const serializedProcesses = [...picked].sort((a, b) => b.cpu - a.cpu || b.memory - a.memory).map((proc) => ({
      id: keyOf(proc),
      pid: proc.pid,
      parent: proc.parent,
      name: proc.name,
      cpu: Math.round(proc.cpu * 10) / 10,
      memory: proc.memory,
      started: Math.round(proc.started),
      isOwn: own.has(proc.pid),
      isInit: proc.pid === 1,
      ports: (portsByPid.get(proc.pid) ?? []).sort((a, b) => a - b)
    }));
    return {
      type: "snapshot",
      system: on,
      now: Date.now(),
      load: {
        ...load,
        cpu: load.cpu === null ? null : Math.min(100, Math.round(load.cpu * 10) / 10)
      },
      points: points.slice(-MOST_POINTS),
      ports: serializedPorts,
      processes: serializedProcesses,
      totalProcesses: processes.length
    };
  } catch (error) {
    return { type: "error", text: words(locale)("failed", { why: reason(error) }) };
  }
}

// src/index.ts
var disposeStatus;
var index_default = defineExtension({
  activate(codeg) {
    const locale = () => codeg.locale.startsWith("zh") ? "zh-CN" : "en";
    codeg.panels.handle("overview", {
      snapshot: (input) => snapshot(locale(), input === true),
      stop: (input, { signal }) => stop(input, locale(), signal)
    });
    const label = () => locale() === "zh-CN" ? "\u7CFB\u7EDF\u76D1\u63A7" : "System Monitor";
    const fallback = () => codeg.statusBar.set("load", { icon: "activity", text: label() });
    let active = true;
    let pending = false;
    const update = async () => {
      if (pending || !active) return;
      pending = true;
      try {
        const summary = await status(locale());
        if (active) codeg.statusBar.set("load", { icon: "activity", ...summary, tooltip: label() });
      } catch {
        if (active) fallback();
      } finally {
        pending = false;
      }
    };
    fallback();
    void update();
    const timer = setInterval(update, 15e3);
    timer.unref();
    const language = codeg.onDidChangeLocale(update);
    disposeStatus = () => {
      active = false;
      clearInterval(timer);
      language.dispose();
    };
  },
  deactivate() {
    disposeStatus?.();
    disposeStatus = void 0;
  }
});
