CREATE TABLE "missions" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "missions_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"minimum_level" integer NOT NULL,
	"duration" integer NOT NULL,
	"health" integer NOT NULL,
	"mana" integer NOT NULL,
	"exp" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "monsters" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "monsters_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"health" integer NOT NULL,
	"mana" integer NOT NULL,
	"exp" integer NOT NULL,
	"level" integer NOT NULL,
	"is_on_a_mission" boolean NOT NULL
);
