# Очистка базы и контроль бесплатных лимитов

## Что подтверждено
- База ~2,85 ГБ: `btc_candles` 2430 МБ, `eth_candles` 230 МБ, `scanner_logs` 128 МБ, `trade_ml_memory` 49 МБ, остальные трейдинговые — единицы МБ и меньше.
- Код сайта имён эти таблицы не использует (только сгенерированные типы).
- Таблицы сайта: `names_enriched`, `enrich_runs`, `llm_quota_usage`, `name_signatures`, `swipe_sessions`, `profiles` — их НЕ трогаем.

## Шаг 1. Удаление чужих таблиц (одна миграция, нужно ваше подтверждение)
Удаляются все трейдинговые таблицы:
btc_candles, eth_candles, scanner_logs, trade_ml_memory, btc_indicators, indicator_stats, indicator_signals, price_snapshots, price_levels, scanner_metrics, ml_weight_history, ml_strategy_weights, ml_feature_store, ml_position_timeline, signal_history, committee_members, committee_votes, pump_alerts, pump_details, pump_events, pump_patterns, pump_predictions, pump_statistics, bot_configs, bot_trades, live_positions, trader_events, trading_signals, tradingview_signals, detected_patterns, pattern_fingerprints, pattern_matches, pattern_statistics, chart_formations, prediction_accuracy_stats, cron_job_logs, selenium_configs, backtests, optimizations, sr_events, strategy_stats, sync_tracker, data_sync_status, cache_metadata, watchlist, api_keys, user_api_keys.
Перед этим — снять cron-задачи, которые писали в эти таблицы (кроме `enrich-names`).

## Шаг 2. Хранение журнала автопополнения
- Разово удалить записи `enrich_runs` старше 7 дней.
- Ежедневная (1 раз в сутки) очистка `enrich_runs` старше 7 дней.

## Шаг 3. Предохранитель в `enrich-names`
- Перед генерацией проверять размер базы (функция `db_size_bytes()`); при > 400 МБ или > 20 000 имён — пауза, запись причины в журнал.

## Шаг 4. Возврат места
- Place освобождается при DROP сразу; `VACUUM` для `enrich_runs` после очистки.
- Проверить итоговый размер запросом и что сайт/автопополнение работают.

## Технические детали
- DROP ... CASCADE через миграцию (требует одобрения).
- Типы `types.ts` обновятся автоматически.
- Записать правило лимитов в AGENTS.md.
