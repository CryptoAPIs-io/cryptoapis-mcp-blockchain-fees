import { test } from "node:test";
import assert from "node:assert/strict";

import { EvmFeesToolSchema } from "../dist/tools/evm-fees/schema.js";

test("value describes whole native coins, not wei", () => {
    assert.strictEqual(
        EvmFeesToolSchema.shape.value.description,
        'Amount in whole native coins, not wei, e.g. "0.001" for 0.001 ETH (required for estimate-native-coin-transfer-gas; optional for estimate-contract-interaction-gas)'
    );
});

test("amount describes the token's smallest unit (base units), with a tron exception", () => {
    assert.strictEqual(
        EvmFeesToolSchema.shape.amount.description,
        'Token amount in the token\'s smallest unit (base units), e.g. "1000000" for 1 token with 6 decimals; on tron it is read as whole tokens with 6 decimals (required for estimate-token-transfer-gas)'
    );
});

test("no touched field description names a smallest unit outside the named exceptions", () => {
    const forbidden = /smallest unit|in wei\b|in drops\b|in sun for native|base units for trc20/i;
    // Exception: amount legitimately says "smallest unit (base units)".
    const exceptions = new Set(["amount"]);
    for (const [name, field] of Object.entries(EvmFeesToolSchema.shape)) {
        if (exceptions.has(name)) {
            continue;
        }
        const description = field.description;
        assert.ok(
            !forbidden.test(description ?? ""),
            `${name} description should not name a smallest unit: "${description}"`
        );
    }
});
