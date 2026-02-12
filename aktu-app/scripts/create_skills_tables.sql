-- Skills Table
create table public.skills (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  icon text,
  parent_id uuid references public.skills(id),
  max_level int default 5,
  branch text -- 'Common', 'CSE', etc.
);

-- User Skills Progress
create table public.user_skills (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  skill_id uuid references public.skills(id) not null,
  level int default 0,
  xp int default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, skill_id)
);

-- RLS
alter table public.skills enable row level security;
alter table public.user_skills enable row level security;

create policy "Public skills are viewable by everyone." on public.skills for select using (true);
create policy "Users can view own skills." on public.user_skills for select using (auth.uid() = user_id);
create policy "Users can update own skills." on public.user_skills for update using (auth.uid() = user_id);
create policy "Users can insert own skills." on public.user_skills for insert with check (auth.uid() = user_id);

-- Seed Basic Skills
insert into public.skills (name, description, icon, branch) values 
('Problem Solving', 'Ability to solve complex engineering problems', 'psychology', 'Common'),
('Coding', 'Proficiency in programming languages', 'code', 'CSE'),
('Circuit Design', 'Ability to design electrical circuits', 'memory', 'ECE'),
('Thermodynamics', 'Understanding of heat and energy', 'local_fire_department', 'ME'),
('Mathematics', 'Advanced utility of mathematical concepts', 'functions', 'Common');
