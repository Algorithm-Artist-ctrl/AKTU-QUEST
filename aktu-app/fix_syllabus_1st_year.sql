-- FIX SYLLABUS FOR 1ST YEAR (COMMON TO ALL BRANCHES)
-- This script deletes existing subjects for Sem 1 & 2 and re-seeds them with a standard scheme.
-- SEM 1: Physics Cycle (Math 1, Physics, Electrical, PPS, AI)
-- SEM 2: Chemistry Cycle (Math 2, Chemistry, Electronics, Mech, Soft Skills/Ecology)

BEGIN;

-- 1. DELETE EXISTING 1ST YEAR SUBJECTS (To avoid duplicates)
DELETE FROM public.units 
WHERE subject_id IN (SELECT id FROM public.subjects WHERE semester IN (1, 2));

DELETE FROM public.subjects 
WHERE semester IN (1, 2);

-- 2. INSERT NEW SUBJECTS
-- We use a temporary table or variables to help, but standard insertions works best.
-- We will insert for ALL branches: CSE, ECE, ME, EE, CE, IT, AI, DS

DO $$
DECLARE
    b text;
    branches text[] := ARRAY['CSE', 'ECE', 'ME', 'EE', 'CE', 'IT', 'AI', 'DS'];
    sub_id uuid;
BEGIN
    FOREACH b IN ARRAY branches
    LOOP
        -- SEMESTER 1 (Physics Cycle + AI)
        
        -- BAS-103: Engineering Mathematics-I
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BAS-103', 'Engineering Mathematics-I', b, 1, 1, 'calculate', 'Core')
        RETURNING id INTO sub_id;
        
        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Matrices', 'Inverse, Rank, System of Linear Equations, Cayley-Hamilton, Eigen Values/Vectors', 10),
        (sub_id, 2, 'Differential Calculus-I', 'Successive Differentiation, Leibnitz Theorem, Partial Derivatives, Euler Theorem', 10),
        (sub_id, 3, 'Differential Calculus-II', 'Taylor/Maclaurin Series, Jacobians, Maxima/Minima, Lagrange Multipliers', 10),
        (sub_id, 4, 'Multiple Integration', 'Double/Triple Integrals, Change of Order, Beta & Gamma Functions', 10),
        (sub_id, 5, 'Vector Calculus', 'Gradient, Divergence, Curl, Line/Surface/Volume Integrals, Gauss/Green/Stokes', 10);

        -- BAS-101: Engineering Physics
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BAS-101', 'Engineering Physics', b, 1, 1, 'science', 'Core')
        RETURNING id INTO sub_id;
        
        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Quantum Mechanics', 'Planck’s Theory, Compton Effect, Schrodinger Wave Equation, Particle in Box', 10),
        (sub_id, 2, 'Electromagnetic Field Theory', 'Maxwell Equations, Poynting Vector, EM Waves in Vacuum/Dielectric', 10),
        (sub_id, 3, 'Wave Optics', 'Interference, Newton’s Rings, Diffraction, Grating, Rayleigh Criterion', 10),
        (sub_id, 4, 'Fiber Optics & Laser', 'Optical Fibers, Acceptance Angle, Ruby/He-Ne Laser, Applications', 10),
        (sub_id, 5, 'Superconductors & Nano-Materials', 'Meissner Effect, Type I/II, High Tc Superconductors, Nanomaterials', 10);

        -- BEE-101: Fundamental of Electrical Engineering
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BEE-101', 'Fund. of Electrical Engineering', b, 1, 1, 'electric_bolt', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'DC Circuits', 'Circuit Elements, KCL/KVL, Thevenin/Norton/Superposition Theorems', 10),
        (sub_id, 2, 'Steady-State AC Circuits', 'RLC Series/Parallel, Resonance, Power Factor, 3-Phase Systems', 10),
        (sub_id, 3, 'Transformers', 'Principle, EMF Equation, Equivalent Circuit, Losses, Efficiency', 10),
        (sub_id, 4, 'Electrical Machines', 'DC Machines, Induction Motors (3-Phase/1-Phase), Synchronous Machines', 10),
        (sub_id, 5, 'Electrical Installations', 'Switchgear, Fuse, MCB, Earthing, Battery, Wiring', 10);

        -- BCS-101: Programming for Problem Solving
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BCS-101', 'Programming for Problem Solving', b, 1, 1, 'terminal', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Basics of Programming', 'Algorithms, Flowcharts, C Basics, Data Types, Operators (Arithmetic/Logical)', 10),
        (sub_id, 2, 'Conditionals & Loops', 'If-Else, Switch, While, Do-While, For Loops, Break/Continue', 10),
        (sub_id, 3, 'Arrays & Functions', '1D/2D Arrays, Searching/Sorting, Functions, Recursion, Parameter Passing', 10),
        (sub_id, 4, 'Pointers & Strings', 'Pointer Basics, Dynamic Memory, String Functions (strlen, strcpy, etc.)', 10),
        (sub_id, 5, 'Structures & File Handling', 'Structure, Union, Enum, File Operations (Open, Read, Write)', 10);

        -- BAI-101: Engineering & AI
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BAI-101', 'Introduction to Engineering & AI', b, 1, 1, 'smart_toy', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Engineering Overview', 'Branches, Industries, Role of Engineers, Ethics', 10),
        (sub_id, 2, 'Introduction to AI', 'Definitions, History, Types (Weak/Strong), Applications', 10),
        (sub_id, 3, 'Machine Learning Basics', 'Supervised, Unsupervised, Reinforcement Learning Concepts', 10),
        (sub_id, 4, 'Data & Neural Nets', 'Data Types, Big Data, Basic Neural Network Structure', 10),
        (sub_id, 5, 'AI in Engineering', 'Smart Cities, Manufacturing, Healthcare, Future Trends', 10);


        -- SEMESTER 2 (Chemistry Cycle + Mech + Electronics)

        -- BAS-203: Engineering Mathematics-II
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BAS-203', 'Engineering Mathematics-II', b, 1, 2, 'functions', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Ordinary Differential Equations', 'Linear ODEs with Constant Coefficients, Cauchy-Euler, Variation of Parameters', 10),
        (sub_id, 2, 'Multivariable Calculus', 'Application to Area, Volume, Centre of Gravity, Moment of Inertia', 10),
        (sub_id, 3, 'Sequence & Series', 'Convergence Tests (Ratio, Root, Comparison), Fourier Series', 10),
        (sub_id, 4, 'Complex Variable - Differentiation', 'Analytic Functions, C-R Equations, Harmonic Functions', 10),
        (sub_id, 5, 'Complex Variable - Integration', 'Cauchy Integral Theorem/Formula, Taylor/Laurent Series, Residues', 10);

        -- BAS-202: Engineering Chemistry
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BAS-202', 'Engineering Chemistry', b, 1, 2, 'science', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Atomic & Molecular Structure', 'MO Theory (homonuclear/heteronuclear), Band Theory, Liquid Crystals, Nanomaterials, Green Chemistry', 10),
        (sub_id, 2, 'Spectroscopy & Stereochemistry', 'UV-Visible, IR, NMR (H-1), Optical Isomerism, Geometrical Isomerism', 10),
        (sub_id, 3, 'Electrochemistry & Corrosion', 'Nernst Eq, Batteries (Lead-Acid), Corrosion (Types, Control), Cement', 10),
        (sub_id, 4, 'Water Technology', 'Hardness, Zeolite/Ion-Exchange, Breakpoint Chlorination, Fuel Characteristics', 10),
        (sub_id, 5, 'Polymers & Organometallics', 'Polymerization types, Conducting Polymers, Organometallic Compounds (Grignard)', 10);

        -- BEC-201: Fund. of Electronics Engineering
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BEC-201', 'Fund. of Electronics Engineering', b, 1, 2, 'memory', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Semiconductor Diodes', 'PN Junction, V-I Characteristics, Zener Diode, Rectifiers, Clippers/Clampers', 10),
        (sub_id, 2, 'BJT & Application', 'BJT Configurations (CB, CE, CC), Biasing, CE Amplifier', 10),
        (sub_id, 3, 'FET & MOSFET', 'JFET Construction/Working, MOSFET (Depletion/Enhancement)', 10),
        (sub_id, 4, 'Op-Amps', 'Ideal Op-Amp, Inverting/Non-inverting, Integrator, Differentiator', 10),
        (sub_id, 5, 'Digital Electronics', 'Number Systems, Logic Gates, Boolean Algebra, K-Map, IoT Basics', 10);

        -- BME-201: Fund. of Mechanical Engineering
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BME-201', 'Fund. of Mechanical Engineering', b, 1, 2, 'settings', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Force Systems', 'Coplanar/Non-Coplanar Forces, Moment, Friction, Beam Reactions', 10),
        (sub_id, 2, 'Mechanics of Solids', 'Stress-Strain, Hooke’s Law, Elastic Constants, SFD & BMD', 10),
        (sub_id, 3, 'Thermodynamics', 'Laws of Thermodynamics, Heat Engines, Rankine Cycle, IC Engines (Otto/Diesel)', 10),
        (sub_id, 4, 'Fluid Mechanics', 'Fluid Properties, Pascal Law, Bernoulli Eq., Turbines/Pumps', 10),
        (sub_id, 5, 'Mechatronics & Measurements', 'Sensors, Actuators, Vernier Caliper, Errors in Measurement', 10);

        -- BAS-204: Environment & Ecology (Alternates with Soft Skills)
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BAS-204', 'Environment & Ecology', b, 1, 2, 'forest', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Ecosystems & Resources', 'Ecosystem Structure, Food Chains, Mineral/Food/Energy Resources', 10),
        (sub_id, 2, 'Biodiversity', 'Genetic/Species Diversity, Threats, Conservation', 10),
        (sub_id, 3, 'Pollution', 'Air, Water, Soil, Noise, Thermal, Nuclear Pollution', 10),
        (sub_id, 4, 'Social Issues', 'Sustainable Development, Water Conservation, Climate Change, Laws', 10),
        (sub_id, 5, 'Human Population', 'Population Growth, Health, Human Rights, Value Education', 10);

        -- BAS-205: Soft Skills
        INSERT INTO public.subjects (code, name, branch, year, semester, icon, type)
        VALUES ('BAS-205', 'Soft Skills', b, 1, 2, 'record_voice_over', 'Core')
        RETURNING id INTO sub_id;

        INSERT INTO public.units (subject_id, unit_number, name, description, total_questions) VALUES
        (sub_id, 1, 'Communication Basics', 'Process, Barriers, Flow of Communication', 10),
        (sub_id, 2, 'Listening & Speaking', 'Active Listening, Pronunciation, Public Speaking', 10),
        (sub_id, 3, 'Reading & Writing', 'Comprehension, Précis Writing, Report Writing', 10),
        (sub_id, 4, 'Presentation Skills', 'Body Language, Visual Aids, Interview Skills', 10),
        (sub_id, 5, 'Group Dynamics', 'Leadership, Teamwork, Group Discussions', 10);

    END LOOP;
END $$;

COMMIT;
