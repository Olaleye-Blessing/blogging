-- Up Migration
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()

  CONSTRAINT tag_name_lowercase CHECK (name = lower(name)),
  CONSTRAINT tag_cannot_be_blank CHECK (length(trim(name)) > 0),
  CONSTRAINT tag_max_char CHECK (length(trim(name)) <= 30)
);


CREATE TABLE post_tags (
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- Down Migration
DROP TABLE post_tags;
DROP TABLE tags;
