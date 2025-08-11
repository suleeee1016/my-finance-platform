# Örnek finansal veriler için SQL script
-- Test kullanıcısı
INSERT INTO users (id, email, password_hash, first_name, last_name, monthly_income, risk_tolerance, financial_goals) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'demo@finobaai.com', '$2b$10$rOjWIQYaWJrU5gxD.ZTwc.dummy', 'Demo', 'Kullanıcı', 15000.00, 'medium', ARRAY['emergency_fund', 'retirement', 'investment']);

-- Finansal hesaplar
INSERT INTO financial_accounts (user_id, account_type, account_name, bank_name, balance) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'checking', 'Ana Hesap', 'Garanti BBVA', 25000.00),
('550e8400-e29b-41d4-a716-446655440000', 'savings', 'Acil Durum Fonu', 'İş Bankası', 50000.00),
('550e8400-e29b-41d4-a716-446655440000', 'investment', 'Yatırım Hesabı', 'Ak Yatırım', 120000.00);

-- Örnek işlemler (son 3 ay)
INSERT INTO transactions (user_id, account_id, transaction_type, category, amount, description, transaction_date) VALUES
('550e8400-e29b-41d4-a716-446655440000', (SELECT id FROM financial_accounts WHERE account_name = 'Ana Hesap' LIMIT 1), 'income', 'salary', 15000.00, 'Maaş', '2024-01-01'),
('550e8400-e29b-41d4-a716-446655440000', (SELECT id FROM financial_accounts WHERE account_name = 'Ana Hesap' LIMIT 1), 'expense', 'housing', -4500.00, 'Kira', '2024-01-02'),
('550e8400-e29b-41d4-a716-446655440000', (SELECT id FROM financial_accounts WHERE account_name = 'Ana Hesap' LIMIT 1), 'expense', 'food', -1200.00, 'Market Alışverişi', '2024-01-03'),
('550e8400-e29b-41d4-a716-446655440000', (SELECT id FROM financial_accounts WHERE account_name = 'Ana Hesap' LIMIT 1), 'expense', 'transportation', -800.00, 'Yakıt', '2024-01-04'),
('550e8400-e29b-41d4-a716-446655440000', (SELECT id FROM financial_accounts WHERE account_name = 'Ana Hesap' LIMIT 1), 'expense', 'entertainment', -600.00, 'Sinema ve Yemek', '2024-01-05');

-- Örnek yatırım portföyü
INSERT INTO portfolio (user_id, symbol, asset_type, quantity, average_price, current_price, market_value, purchase_date) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'BIST30', 'etf', 1000, 120.50, 125.30, 125300.00, '2024-01-01'),
('550e8400-e29b-41d4-a716-446655440000', 'THYAO', 'stock', 500, 180.00, 185.50, 92750.00, '2024-01-15'),
('550e8400-e29b-41d4-a716-446655440000', 'AKBNK', 'stock', 1500, 45.20, 48.30, 72450.00, '2024-01-20'),
('550e8400-e29b-41d4-a716-446655440000', 'BTC', 'crypto', 0.15, 800000.00, 850000.00, 127500.00, '2024-01-25');

-- Örnek borçlar
INSERT INTO debts_credits (user_id, debt_type, creditor_name, principal_amount, current_balance, interest_rate, minimum_payment, due_date) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'credit_card', 'Garanti BBVA', 25000.00, 8500.00, 24.00, 850.00, '2024-02-15'),
('550e8400-e29b-41d4-a716-446655440000', 'personal_loan', 'İş Bankası', 75000.00, 45000.00, 18.50, 2250.00, '2024-02-10');

-- Bütçe hedefleri
INSERT INTO budget_goals (user_id, category, monthly_limit, current_spending) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'food', 2000.00, 1200.00),
('550e8400-e29b-41d4-a716-446655440000', 'entertainment', 1000.00, 600.00),
('550e8400-e29b-41d4-a716-446655440000', 'transportation', 1500.00, 800.00),
('550e8400-e29b-41d4-a716-446655440000', 'shopping', 1200.00, 400.00);

-- Finansal hedefler
INSERT INTO financial_goals (user_id, goal_type, title, target_amount, current_amount, target_date, monthly_contribution) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'emergency_fund', 'Acil Durum Fonu', 90000.00, 50000.00, '2024-12-31', 3000.00),
('550e8400-e29b-41d4-a716-446655440000', 'vacation', 'Avrupa Tatili', 25000.00, 8000.00, '2024-06-01', 2000.00),
('550e8400-e29b-41d4-a716-446655440000', 'investment', 'Yatırım Portföyü', 500000.00, 200000.00, '2026-01-01', 5000.00);

-- AI önerileri
INSERT INTO ai_recommendations (user_id, recommendation_type, title, description, priority_score, expected_impact, confidence_score) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'investment', 'Teknoloji ETF Yatırımı', 'Portföyünüzü diversifiye etmek için teknoloji sektörü ETF''i ekleyebilirsiniz.', 85, 12000.00, 0.87),
('550e8400-e29b-41d4-a716-446655440000', 'debt_payment', 'Kredi Kartı Borcu Önceliği', 'Yüksek faizli kredi kartı borcunuzu öncelikle kapatmanızı öneriyoruz.', 95, 5760.00, 0.95),
('550e8400-e29b-41d4-a716-446655440000', 'savings', 'Otomatik Tasarruf Planı', 'Maaşınızın %20''sini otomatik olarak tasarruf hesabına aktarabilirsiniz.', 70, 36000.00, 0.82);

-- Piyasa verileri
INSERT INTO market_data (symbol, price, change_24h, volume, market_cap) VALUES
('BIST30', 125.30, 2.15, 125000000, 15000000000),
('THYAO', 185.50, 1.85, 45000000, 92750000000),
('AKBNK', 48.30, -0.95, 89000000, 241500000000),
('BTC', 850000.00, 3.25, 2500000000, 16575000000000);

-- Bildirimler
INSERT INTO notifications (user_id, notification_type, title, message, priority) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'payment_due', 'Kredi Kartı Ödeme Hatırlatması', 'Garanti BBVA kredi kartı ödemeniz 5 gün içinde vadesi gelecek.', 'high'),
('550e8400-e29b-41d4-a716-446655440000', 'goal_progress', 'Hedef İlerlemesi', 'Acil durum fonu hedefinizin %55''ini tamamladınız!', 'medium'),
('550e8400-e29b-41d4-a716-446655440000', 'market_alert', 'Piyasa Uyarısı', 'THYAO hissesi %5 yükseldi, kar realize etmeyi düşünebilirsiniz.', 'medium');
