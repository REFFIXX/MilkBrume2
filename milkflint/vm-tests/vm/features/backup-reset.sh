# run.py puts a snapshot back. This is "Your own files".
on() {
	mkdir -p /root/milk-own
	echo mine >/root/milk-own/note
	rpc milkflint.maintenance own_files_save '{"files":["/root/milk-own"]}' '@.files[0].path'
}
check() {
	want "a folder of the owner is still there" '[ "$(cat /root/milk-own/note)" = mine ]'
	want "and is still on the list" 'grep -qx /root/milk-own /etc/sysupgrade.conf'
}
