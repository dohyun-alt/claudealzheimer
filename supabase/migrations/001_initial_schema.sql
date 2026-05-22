-- 목소리 앨범 데이터베이스 스키마

-- 가족 테이블
CREATE TABLE families (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    invite_code TEXT UNIQUE NOT NULL,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 사용자 테이블 (auth.users 확장)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT CHECK (role IN ('parent', 'child')) NOT NULL,
    family_id UUID REFERENCES families(id),
    reminder_time TIME,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 음성 녹음 테이블
CREATE TABLE voice_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    family_id UUID REFERENCES families(id) NOT NULL,
    audio_url TEXT NOT NULL,
    transcript TEXT,
    summary TEXT,
    duration INTEGER NOT NULL,
    is_shared BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 알림 설정 테이블
CREATE TABLE notification_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    enabled BOOLEAN DEFAULT TRUE,
    reminder_time TIME DEFAULT '09:00:00',
    push_token TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS (Row Level Security) 정책

-- 가족 테이블 정책
ALTER TABLE families ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their family"
    ON families FOR SELECT
    USING (id IN (
        SELECT family_id FROM users WHERE id = auth.uid()
    ));

CREATE POLICY "Authenticated users can create families"
    ON families FOR INSERT
    WITH CHECK (auth.uid() = created_by);

-- 사용자 테이블 정책
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view family members"
    ON users FOR SELECT
    USING (
        family_id IN (
            SELECT family_id FROM users WHERE id = auth.uid()
        )
        OR id = auth.uid()
    );

CREATE POLICY "Users can update their own profile"
    ON users FOR UPDATE
    USING (id = auth.uid());

CREATE POLICY "New users can insert their profile"
    ON users FOR INSERT
    WITH CHECK (id = auth.uid());

-- 음성 녹음 테이블 정책
ALTER TABLE voice_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view family records"
    ON voice_records FOR SELECT
    USING (
        family_id IN (
            SELECT family_id FROM users WHERE id = auth.uid()
        )
    );

CREATE POLICY "Users can insert their own records"
    ON voice_records FOR INSERT
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own records"
    ON voice_records FOR UPDATE
    USING (user_id = auth.uid());

CREATE POLICY "Users can delete their own records"
    ON voice_records FOR DELETE
    USING (user_id = auth.uid());

-- 알림 설정 테이블 정책
ALTER TABLE notification_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their notification settings"
    ON notification_settings FOR ALL
    USING (user_id = auth.uid());

-- 스토리지 버킷 설정
INSERT INTO storage.buckets (id, name, public)
VALUES ('voice-records', 'voice-records', false);

-- 스토리지 정책
CREATE POLICY "Users can upload their own recordings"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'voice-records'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can view family recordings"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'voice-records'
        AND (storage.foldername(name))[1] IN (
            SELECT u.id::text FROM users u
            WHERE u.family_id IN (
                SELECT family_id FROM users WHERE id = auth.uid()
            )
        )
    );

-- 인덱스
CREATE INDEX idx_voice_records_family_id ON voice_records(family_id);
CREATE INDEX idx_voice_records_user_id ON voice_records(user_id);
CREATE INDEX idx_voice_records_created_at ON voice_records(created_at DESC);
CREATE INDEX idx_users_family_id ON users(family_id);
CREATE INDEX idx_families_invite_code ON families(invite_code);

-- updated_at 자동 업데이트 트리거
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notification_settings_updated_at
    BEFORE UPDATE ON notification_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
