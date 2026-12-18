# MikroORM NestJS integration

The [pack](../pack.json) pins [`@mikro-orm/nestjs` 7.1.0](https://registry.npmjs.org/@mikro-orm%2fnestjs/7.1.0). `NEST-MIKRO-001` checks for missing or nullish options at calls resolved to `MikroOrmModule.forRoot`. It applies to the explicit argument in either the single-configuration or array overload. Opaque arguments stay unresolved.

The check follows the adapter's [published call forwarding](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/src/mikro-orm.module.ts#L26-L36) and [first options access](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/src/mikro-orm-core.module.ts#L38-L44). The adapter owns this requirement, so the pack binds the integration release without an additional exact peer pin. See the [evidence and examples](evidence.md).
