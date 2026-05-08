-- Create the schema first
CREATE SCHEMA IF NOT EXISTS message_store;

-- Create the table
CREATE TABLE IF NOT EXISTS message_store.messages (
    id UUID NOT NULL DEFAULT gen_random_uuid(),
    stream_name text NOT NULL,
    type text NOT NULL,
    position bigint NOT NULL,
    global_position bigserial NOT NULL,
    data jsonb,
    metadata jsonb,
    time TIMESTAMP WITHOUT TIME ZONE DEFAULT (now() AT TIME ZONE 'utc') NOT NULL
);

-- Add the primary key
ALTER TABLE message_store.messages
ADD PRIMARY KEY (global_position) NOT DEFERRABLE INITIALLY IMMEDIATE;

-- Create the write_message function
CREATE OR REPLACE FUNCTION write_message(
    _id varchar,
    _stream_name varchar,
    _type varchar,
    _data jsonb,
    _metadata jsonb DEFAULT NULL,
    _expected_version bigint DEFAULT NULL
)
RETURNS bigint  -- or whatever return type you need
LANGUAGE plpgsql  -- <-- THIS WAS MISSING
AS $$
DECLARE
    _position bigint;
BEGIN
    -- Get next position for this stream
    SELECT COALESCE(MAX(position), -1) + 1 INTO _position
    FROM message_store.messages
    WHERE stream_name = _stream_name;

    -- Check expected version if provided
    IF _expected_version IS NOT NULL AND _position != _expected_version THEN
        RAISE EXCEPTION 'Expected version %, but next position is %', 
            _expected_version, _position;
    END IF;

    -- Insert the message
    INSERT INTO message_store.messages (
        id, stream_name, type, position, data, metadata
    ) VALUES (
        _id, _stream_name, _type, _position, _data, _metadata
    );

    RETURN _position;
END;
$$;