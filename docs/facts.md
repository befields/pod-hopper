# Pod Hopper: facts and sources

Every fact the game shows (the question, the right and wrong answers, the fact card, the glossary line for a wrong pick, and the "go deeper" pointer) is checked here against official documentation: docs.redhat.com, access.redhat.com, redhat.com, upstream project sites and man pages. Checked: 2026-12-16.

"Opened" means the page itself was read. "Search" means the URL and its text came from a search result on that official site (docs.redhat.com refuses automated fetches, so most Red Hat guide titles were confirmed that way).

When you add or change a question, add its row here with the page you checked and the date.

## What this check changed (2026-12-16)

- **Red Hat Insights is now Red Hat Lightspeed** (redhat.com and the docs say "formerly Insights"; still included with RHEL subscriptions). The answer and every wrong answer that said Insights now say Red Hat Lightspeed, and the fact card says "formerly Insights".
- **kpatch** covers *selected* Critical and Important kernel CVEs, not all of them; the fact card says so.
- **The journalctl output question** had `systemctl` as a wrong answer, but `systemctl status` also prints the last journal lines; that wrong answer is now `ps aux`.
- **OKD**: OKD and OpenShift are sibling distributions; OKD is built from the OpenShift CI stream and shares most of its source code (okd.io FAQ). The old fact said OpenShift is built from OKD.
- **chmod 755** (an old question, now removed with the beginner "what is" items that moved to Cluster Crossing): it gives group *and* others read and execute.
- **VMs next to containers**: the answer is OpenShift Virtualization, not just OpenShift.
- **Streams for Apache Kafka** runs on OpenShift or on RHEL.
- Six "go deeper" titles updated to the current guide names (web console, routes, projects, time synchronization, oc CLI tools, Red Hat Lightspeed).

## Simplifications

- Q28: ODF bundles Ceph (block, file and on-premises object through RGW) managed by Rook-Ceph, and also NooBaa, the Multicloud Object Gateway, for object storage. The `f` leaves NooBaa out, which is acceptable.
- Q57: Streams for Apache Kafka has guides for OpenShift and for RHEL. "on OpenShift" is a simplification. Optional exact `f`: `Red Hat ships Apache Kafka as Streams for Apache Kafka, on OpenShift or on RHEL.`
- Q17: centos.org says CentOS Stream "tracks just ahead of" RHEL development and is "midstream" between Fedora and RHEL. "Just ahead of the next minor release" is a fair simplification.
- Q48: the real PLAY RECAP line also shows `skipped=0 rescued=0 ignored=0`. The shortened line is a simplification, and `web1` is illustrative.
- Q36, Q44, Q46, Q47: host names, versions, IDs and addresses (web1, 192.0.2.5, httpd-2.4.57-5.el9, C0000201) are illustrative. C0000201 is 192.0.2.1 in hex, so it is consistent. The real sshd line continues with `port N ssh2: <key type> SHA256:...`. chronyc can print "fast" or "slow"; chrony's docs show the "slow" form.
- GLOSS `JBoss EAP`: "not tuned for fast start" is a judgement, not a documented fact. Acceptable as a contrast with Quarkus.
- Q49: Red Hat Lightspeed (Insights) also has patch and remediation services. Satellite remains the best answer for "patch 2,000 servers", so this is not a second right answer.

## Sources: one row per question (bank order)

| # | Short question | Answer | Verdict | Source URL(s) | Checked |
|---|---|---|---|---|---|
| 1 | Copy image registry to registry, no pull | Skopeo | ok | https://github.com/containers/skopeo/blob/main/docs/skopeo-copy.1.md (opened); https://github.com/containers/skopeo (opened, README: inspect without pulling, no daemon) | 2026-12-16 |
| 2 | Build OCI image with no daemon | Buildah | ok | https://github.com/containers/buildah/blob/main/docs/buildah-build.1.md (opened; OCI is the default format, no daemon) | 2026-12-16 |
| 3 | No root on host if a container is broken into | Rootless Podman | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/building_running_and_managing_containers/index (search) | 2026-12-16 |
| 4 | Critical kernel fix, no reboot | kpatch | fixed (E3: selected Critical/Important CVEs) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/managing_monitoring_and_updating_the_kernel/applying-patches-with-kernel-live-patching_assembly_managing-kernel-command-line-parameters-with-uki (search); https://access.redhat.com/solutions/2206511 (search); https://access.redhat.com/articles/7057149 (search) | 2026-12-16 |
| 5 | RHEL 8 to 9 in place | Leapp | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/upgrading_from_rhel_8_to_rhel_9/index (search); https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/upgrading_from_rhel_8_to_rhel_9/reviewing-the-pre-upgrade-report_upgrading-from-rhel-8-to-rhel-9 (search) | 2026-12-16 |
| 6 | Manage one server in a browser | Cockpit | fixed (u title, E5; Insights label, E1) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/managing_systems_using_the_rhel_9_web_console/index (search: port 9090, cockpit.socket) | 2026-12-16 |
| 7 | Non-secret settings per stage | ConfigMap | ok | https://kubernetes.io/docs/concepts/configuration/configmap/ (opened) | 2026-12-16 |
| 8 | DB password out of the image | Secret | ok | https://kubernetes.io/docs/concepts/configuration/secret/ (opened: stored unencrypted in etcd by default; values base64-encoded, "obscures them but does NOT provide any useful level of confidentiality") | 2026-12-16 |
| 9 | Outside hostname on OpenShift | Route | fixed (u title, E5) | https://docs.redhat.com/en/documentation/openshift_container_platform/4.21/html-single/ingress_and_load_balancing/index (search: `oc expose service`) | 2026-12-16 |
| 10 | Isolated space per team | Namespace | fixed (u title, E5); f ok | https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html-single/building_applications/index (search); https://docs.redhat.com/en/documentation/openshift_container_platform/3.11/html/architecture/core-concepts (search: "a project is a Kubernetes namespace with additional annotations") | 2026-12-16 |
| 11 | 3 copies plus rolling updates | Deployment | ok | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ (opened: RollingUpdate is the default); https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ (opened) | 2026-12-16 |
| 12 | throughput-performance profile | tuned | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/monitoring_and_managing_system_status_and_performance/getting-started-with-tuned_monitoring-and-managing-system-status-and-performance (search) | 2026-12-16 |
| 13 | Clocks drift | chronyd | fixed (u title, E5) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/configuring-time-synchronization_configuring-basic-system-settings (search) | 2026-12-16 |
| 14 | Open web traffic in the firewall | firewall-cmd | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/configuring_firewalls_and_packet_filters/index (search); https://firewalld.org/documentation/man-pages/firewall-cmd.html (opened: --permanent, --reload) | 2026-12-16 |
| 15 | Encrypted Ansible secrets in Git | Vault | ok | https://docs.ansible.com/projects/ansible/latest/vault_guide/index.html (search; title "Protecting sensitive data with Ansible vault") | 2026-12-16 |
| 16 | Share roles, modules and plugins as one package | Collection | ok | https://docs.ansible.com/projects/ansible/latest/collections_guide/index.html (search; "Using Ansible collections") | 2026-12-16 |
| 17 | Upstream just ahead of RHEL minor | CentOS Stream | simplification: centos.org says "tracks just ahead of RHEL development", midstream | https://www.centos.org/centos-stream/ (opened) | 2026-12-16 |
| 18 | Features appear first, years ahead | Fedora | ok | https://www.centos.org/centos-stream/ (opened: midstream between Fedora and RHEL); docs.fedoraproject.org could not be opened (bot check), centos.org covers the Fedora → CentOS Stream → RHEL path | 2026-12-16 |
| 19 | OpenShift Virtualization upstream | KubeVirt | ok | https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html/virtualization/about (search: KubeVirt CR, virt-launcher); https://kubevirt.io/ (opened). oVirt as the upstream of Red Hat (Enterprise) Virtualization: ovirt.org 3.4 release announcement (search) | 2026-12-16 |
| 20 | OpenShift Pipelines base | Tekton | ok | https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/1.23 (search: Pipelines based on Tekton) | 2026-12-16 |
| 21 | OpenShift GitOps base | Argo CD | ok | https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/1.16 (search: uses Argo CD as the declarative GitOps engine) | 2026-12-16 |
| 22 | Service Mesh base | Istio | ok | https://docs.redhat.com/en/documentation/red_hat_openshift_service_mesh/3.0/html-single/migrating_from_service_mesh_2_to_service_mesh_3/index (search: SM 3 is based directly on Istio) | 2026-12-16 |
| 23 | Serverless, scale to zero | Knative | ok | https://docs.redhat.com/en/documentation/red_hat_openshift_serverless/1.32/html-single/serving/index (search: Knative Serving scales to zero replicas) | 2026-12-16 |
| 24 | Controller grew from | AWX | ok | https://github.com/ansible/awx (search: web UI, REST API, task engine; one of the upstreams of AAP); https://access.redhat.com/articles/6184841 (search) | 2026-12-16 |
| 25 | Satellite 6 upstream | Foreman | ok | https://access.redhat.com/articles/1343683 (search); https://docs.redhat.com/en/documentation/red_hat_satellite/6.2/html/transition_guide/chap-red_hat_satellite-transition_guide-comparing_satellite_5_and_satellite_6 (search: Sat 5 on Spacewalk; Sat 6 on Foreman, Katello, Candlepin, Pulp); https://theforeman.org/ (opened) | 2026-12-16 |
| 26 | OKD is a sibling of | OpenShift | fixed (E4, more exact wording) | https://okd.io/docs/project/ (opened); https://okd.io/docs/project/faq/ (opened); https://docs.okd.io/ (opened; legacy upstream wording) | 2026-12-16 |
| 27 | Upstream of Red Hat's registry | Project Quay | ok | https://www.projectquay.io/ (opened: "powers Red Hat Quay", Clair scans every pushed image) | 2026-12-16 |
| 28 | ODF storage project | Ceph | simplification: object storage also uses NooBaa (MCG) | https://docs.redhat.com/en/documentation/red_hat_openshift_data_foundation/4.18/html-single/red_hat_openshift_data_foundation_architecture/index (search: Ceph, Rook-Ceph operator, NooBaa) | 2026-12-16 |
| 29 | IdM built from | FreeIPA | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/6/html/6.2_release_notes/interoperability (search: IdM based on FreeIPA); https://www.freeipa.org/ (opened: 389 DS, MIT Kerberos, DNS, Dogtag); https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/planning_identity_management/index (search) | 2026-12-16 |
| 30 | Tower is now automation... | controller | ok | https://www.redhat.com/en/blog/whats-new-in-ansible-automation-platform-2-automation-controller (search: AAP 2.0 includes automation controller 4.0, "the improved and renamed Ansible Tower"); https://access.redhat.com/articles/6184841 (search) | 2026-12-16 |
| 31 | CodeReady Workspaces is now OpenShift... | Dev Spaces | ok | https://developers.redhat.com/articles/2022/05/12/developer-tools-rebrand-say-farewell-codeready-name (search: Dev Spaces was CodeReady Workspaces; OpenShift Local was CodeReady Containers, May 2022) | 2026-12-16 |
| 32 | RH-SSO replaced by Red Hat build of | Keycloak | ok | https://access.redhat.com/products/red-hat-build-keycloak/ (search: replaces planned future RH-SSO releases); https://docs.redhat.com/en/documentation/red_hat_build_of_keycloak/26.4/html-single/migration_guide/index (search: migrate RH-SSO 7.6) | 2026-12-16 |
| 33 | Output `/home/student` | pwd | ok | https://man7.org/linux/man-pages/man1/pwd.1.html (opened) | 2026-12-16 |
| 34 | Output `Enforcing` | getenforce | ok | https://man7.org/linux/man-pages/man8/getenforce.8.html (opened: reports enforcing, permissive or disabled) | 2026-12-16 |
| 35 | Loaded/Active lines | systemctl status | ok | https://man7.org/linux/man-pages/man1/systemctl.1.html (opened) | 2026-12-16 |
| 36 | sshd log line | journalctl | fixed (E2: wrong answer `systemctl` can also print it); simplification: line shortened, web1 and 192.0.2.5 illustrative | https://man7.org/linux/man-pages/man1/journalctl.1.html (opened); https://man7.org/linux/man-pages/man1/systemctl.1.html (opened) | 2026-12-16 |
| 37 | CONTAINER ID ... NAMES header | podman ps | ok (header exact; default shows only running containers) | https://docs.podman.io/en/latest/markdown/podman-ps.1.html (opened) | 2026-12-16 |
| 38 | REPOSITORY TAG IMAGE ID CREATED SIZE | podman images | ok (header exact) | https://docs.podman.io/en/latest/markdown/podman-images.1.html (opened); https://github.com/containers/skopeo (opened) | 2026-12-16 |
| 39 | NAME READY STATUS RESTARTS AGE | oc get pods | ok (same header as kubectl get pods) | https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ (opened: header shown); https://docs.redhat.com/en/documentation/openshift_container_platform/4.17/html-single/cli_tools/index (search) | 2026-12-16 |
| 40 | Cluster user `developer` | oc whoami | ok | https://docs.redhat.com/en/documentation/openshift_container_platform/4.7/html-single/cli_tools/index (search: "Display the currently authenticated user") | 2026-12-16 |
| 41 | Filesystem Size Used Avail Use% Mounted on | df -h | ok (the man page has no sample header; its field names size/used/avail/pcent/target match; the header is GNU df's normal output) | https://man7.org/linux/man-pages/man1/df.1.html (opened) | 2026-12-16 |
| 42 | total used free shared buff/cache available | free -h | ok | https://man7.org/linux/man-pages/man1/free.1.html (opened: available is an estimate of memory for starting new applications without swapping) | 2026-12-16 |
| 43 | repo id / repo name | dnf repolist | ok (default lists enabled repos, --all adds disabled ones; header not shown in the docs, matches dnf4 on RHEL 9) | https://dnf.readthedocs.io/en/latest/command_ref.html (opened) | 2026-12-16 |
| 44 | httpd-2.4.57-5.el9.x86_64 | rpm -q &lt;pkg&gt; | ok; simplification: version illustrative; rpm -V reports only discrepancies | https://rpm.org/docs/latest/man/rpm.8 (opened) | 2026-12-16 |
| 45 | Current active profile: ... | tuned-adm | ok (exact text in the RHEL 9 guide) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/monitoring_and_managing_system_status_and_performance/getting-started-with-tuned_monitoring-and-managing-system-status-and-performance (search); https://github.com/redhat-performance/tuned/blob/master/man/tuned-adm.8 (opened) | 2026-12-16 |
| 46 | Reference ID / Stratum / System time | chronyc tracking | ok; simplification: values illustrative (docs show "slow"; "fast" is also printed) | https://chrony-project.org/doc/4.6/chronyc.html (opened) | 2026-12-16 |
| 47 | public (active) target services | firewall-cmd | ok (from --list-all; services match RHEL 9 defaults; a full sample output wasn't on the pages opened) | https://firewalld.org/documentation/man-pages/firewall-cmd.html (opened); https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_firewalls_and_packet_filters/using-and-configuring-firewalld_firewall-packet-filters (search) | 2026-12-16 |
| 48 | PLAY RECAP | ansible-playbook | simplification: the real recap also has skipped/rescued/ignored | https://docs.ansible.com/ansible/latest/cli/ansible-playbook.html (opened: runs playbooks); https://docs.ansible.com/ansible/latest/getting_started/get_started_playbook.html (opened: example PLAY RECAP with ok, changed, unreachable, failed, skipped, rescued, ignored) | 2026-12-16 |
| 49 | Patch 2,000 servers | Satellite | ok (rename the Insights wrong answer, E1) | https://docs.redhat.com/en/documentation/red_hat_satellite/6.18/html/overview_concepts_and_deployment_considerations/satellite-overview (search) | 2026-12-16 |
| 50 | Spot risks before outage | Insights | fixed (E1: now Red Hat Lightspeed; still included with RHEL) | https://www.redhat.com/en/technologies/management/enterprise-linux/lightspeed-rhel (opened); https://access.redhat.com/support/insights/faq (opened); https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/html-single/getting_started_with_red_hat_lightspeed/index (search) | 2026-12-16 |
| 51 | Java slow start, high memory | Quarkus | ok | https://quarkus.io/ (opened) | 2026-12-16 |
| 52 | VMs and containers side by side | OpenShift Virtualization | ok | https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html/virtualization/about (search); https://kubevirt.io/ (opened) | 2026-12-16 |
| 53 | Scan and block images by policy | RHACS | ok (build, deploy and runtime enforcement confirmed; rename the Insights wrong answer, E1) | https://docs.redhat.com/en/documentation/red_hat_advanced_cluster_security_for_kubernetes/4.6/html/operating/managing-security-policies (search) | 2026-12-16 |
| 54 | 40 clusters, one place for policies | RHACM | ok (rename the Insights wrong answer, E1) | https://docs.redhat.com/en/documentation/red_hat_advanced_cluster_management_for_kubernetes/2.8/html-single/governance/index (search) | 2026-12-16 |
| 55 | Ready workspaces in the browser | Dev Spaces | ok (devfile confirmed) | https://docs.redhat.com/en/documentation/red_hat_openshift_dev_spaces/3.27/html-single/user_guide/index (search) | 2026-12-16 |
| 56 | Portal with templates and catalog | Developer Hub | ok | https://docs.redhat.com/en/documentation/red_hat_developer_hub/1.10/html/customizing_red_hat_developer_hub/about-software-templates_customizing-rhdh (search). Backstage basis not stated on a page I opened; widely documented | 2026-12-16 |
| 57 | Stream millions of events | Apache Kafka | simplification: Streams for Apache Kafka also runs on RHEL | https://docs.redhat.com/en/documentation/streams_for_apache_kafka (search: guides for OpenShift and RHEL) | 2026-12-16 |
| 58 | Sign in once to all web apps | Keycloak | ok | https://docs.redhat.com/en/documentation/red_hat_build_of_keycloak/26.4/html-single/migration_guide/index (search); https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/planning_identity_management/index (search: Red Hat SSO is based on Keycloak) | 2026-12-16 |
| 59 | OS built and shipped like apps | RHEL image mode | ok (bootc confirmed) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/using_image_mode_for_rhel_to_build_deploy_and_manage_operating_systems/index (search) | 2026-12-16 |
| 60 | Private registry with CVE scans | Quay | ok | https://docs.redhat.com/en/documentation/red_hat_quay/3/html-single/vulnerability_reporting_with_clair_on_red_hat_quay/index (search) | 2026-12-16 |
| 61 | NOT a container tool | Leapp | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/upgrading_from_rhel_8_to_rhel_9/index (search); https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/building_running_and_managing_containers/assembly_running-skopeo-buildah-and-podman-in-a-container (search) | 2026-12-16 |
| 62 | NOT a Kubernetes object | Playbook | ok | https://kubernetes.io/docs/concepts/overview/working-with-objects/ (opened; title "Objects In Kubernetes") | 2026-12-16 |
| 63 | NOT part of AAP | Argo CD | ok | https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.6/html/planning_your_installation/index (search: controller, hub, Event-Driven Ansible; mesh in AAP 2.1+); https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/1.16 (search) | 2026-12-16 |
| 64 | NOT upstream of an OpenShift feature | Foreman | ok | https://theforeman.org/ (opened); sources as in Q20, Q23 and Q19 | 2026-12-16 |

---

## Sources: the glossary (`GLOSS`, what a wrong pick really is)

| Label(s) | Verdict | Source URL |
|---|---|---|
| Skopeo, skopeo inspect | ok | https://github.com/containers/skopeo |
| Buildah | ok | https://github.com/containers/buildah/blob/main/docs/buildah-build.1.md |
| Podman, Rootless Podman, sudo podman, Privileged mode, --net=host | ok (--net=host: true that it does nothing about root) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/building_running_and_managing_containers/index |
| Quay, Project Quay, Clair, Harbor | ok | https://www.projectquay.io/ ; https://docs.redhat.com/en/documentation/red_hat_quay/3/html-single/vulnerability_reporting_with_clair_on_red_hat_quay/index |
| CRI-O | ok | https://www.redhat.com/en/blog/operator-please-connect-me-to-sandboxed-containers (search: CRI-O is the default runtime interface in OpenShift) |
| kpatch | ok (simplified: selected CVEs only) | see Q4 sources |
| Leapp, dnf upgrade | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/upgrading_from_rhel_8_to_rhel_9/index |
| tuned, tuned-adm | ok | see Q12 and Q45 sources |
| bootc, RHEL image mode | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/using_image_mode_for_rhel_to_build_deploy_and_manage_operating_systems/index |
| Cockpit | ok | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/managing_systems_using_the_rhel_9_web_console/index |
| Satellite, Pulp, Foreman, Spacewalk | ok | https://docs.redhat.com/en/documentation/red_hat_satellite/6.2/html/transition_guide/chap-red_hat_satellite-transition_guide-comparing_satellite_5_and_satellite_6 ; https://access.redhat.com/articles/1343683 |
| Insights | fixed (E1: rename to Red Hat Lightspeed, formerly Insights) | https://access.redhat.com/support/insights/faq |
| ConfigMap, Secret, Annotation, Label | ok (Annotation, Label "not protected": simplification) | https://kubernetes.io/docs/concepts/configuration/configmap/ ; https://kubernetes.io/docs/concepts/configuration/secret/ |
| Route, Namespace | ok | see Q9 and Q10 sources |
| Pod, Node, Deployment, ReplicaSet, Job, Service | ok | https://kubernetes.io/docs/concepts/architecture/nodes/ ; https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ ; https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ |
| chronyd, chronyc tracking, timedatectl, date, hwclock | ok | https://chrony-project.org/doc/4.6/chronyc.html ; RHEL 9 time sync chapter (Q13) |
| crond, sshd, systemctl, systemctl status, journalctl, dmesg, last, uptime, ps aux, uname, hostname, whoami, ls, pwd | ok | https://man7.org/linux/man-pages/man1/systemctl.1.html ; https://man7.org/linux/man-pages/man1/journalctl.1.html ; man7.org pages for cron(8), sshd(8), dmesg(1), last(1), uptime(1), ps(1), uname(1), hostname(1), whoami(1), ls(1) (all opened) |
| firewalld, firewall-cmd | ok | https://firewalld.org/documentation/man-pages/firewall-cmd.html |
| setenforce, semanage, getenforce, sestatus | ok | https://man7.org/linux/man-pages/man8/getenforce.8.html ; https://man7.org/linux/man-pages/man8/setenforce.8.html ; https://man7.org/linux/man-pages/man8/sestatus.8.html ; https://man7.org/linux/man-pages/man8/semanage.8.html (all opened) |
| Vault, ansible-vault | ok | https://docs.ansible.com/projects/ansible/latest/vault_guide/index.html |
| Inventory, Galaxy, Facts, Collection, Playbook, ansible-galaxy, ansible-doc, ansible-playbook, Molecule, ansible-lint | ok | https://docs.ansible.com/projects/ansible/latest/collections_guide/index.html ; https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html ; https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_vars_facts.html ; https://docs.ansible.com/ansible/latest/cli/ansible-galaxy.html (Galaxy: a central repository for collections) ; https://docs.ansible.com/ansible/latest/cli/ansible-doc.html ; https://docs.ansible.com/ansible/latest/cli/ansible-playbook.html ; https://docs.ansible.com/projects/molecule/ ; https://docs.ansible.com/projects/lint/ (all opened) |
| CentOS Stream, Fedora | ok | https://www.centos.org/centos-stream/ |
| CentOS Linux | ok (CentOS Linux 8 ended on 2021-12-31) | https://www.centos.org/centos-linux-eol/ (opened) |
| Debian, Alpine, openSUSE | ok | n/a (general) |
| KubeVirt, oVirt, Kata Containers | ok | https://kubevirt.io/ ; https://www.ovirt.org/develop/release-management/releases/3.4/release-announcement.html (search: oVirt is the upstream of Red Hat Enterprise Virtualization) ; https://docs.redhat.com/en/documentation/openshift_sandboxed_containers/1.5/pdf/openshift_sandboxed_containers_user_guide/OpenShift_Sandboxed_Containers-1.5-OpenShift_sandboxed_containers_user_guide-en-US.pdf (search: Kata Containers is the upstream of OpenShift sandboxed containers) |
| Knative, Tekton, Argo CD, Istio, Pipelines, GitOps | ok | see Q20 to Q23 sources |
| Jenkins, Flux, Helm, Linkerd | ok | n/a (general) |
| Kafka, Apache Kafka | ok | https://docs.redhat.com/en/documentation/streams_for_apache_kafka |
| AWX, controller | ok | https://github.com/ansible/awx ; https://access.redhat.com/articles/6184841 |
| hub, mesh, navigator, automation hub, automation mesh, Event-Driven Ansible | ok (mesh replaced isolated nodes in AAP 2.1; navigator is a text UI) | https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.6/html/planning_your_installation/index ; https://www.redhat.com/en/blog/whats-new-in-ansible-automation-platform-2-automation-controller |
| OpenShift, RHEL | ok | n/a |
| Ceph, Gluster, MinIO, Longhorn | ok (Ceph: simplified, ODF also uses NooBaa) | see Q28 source |
| FreeIPA, OpenLDAP, Samba | ok (IdM uses 389 Directory Server: confirmed on freeipa.org) | https://www.freeipa.org/ |
| Keycloak | ok | see Q32 sources |
| Dev Spaces, Local, OpenShift Local | ok | https://developers.redhat.com/articles/2022/05/12/developer-tools-rebrand-say-farewell-codeready-name |
| Quarkus, JBoss EAP, OpenJDK | ok (JBoss EAP "not tuned for fast start": judgement) | https://quarkus.io/ |
| podman ps, podman images, podman inspect | ok | https://docs.podman.io/en/latest/markdown/podman-ps.1.html ; https://docs.podman.io/en/latest/markdown/podman-images.1.html |
| oc get pods, oc get nodes, oc status, oc whoami | ok (oc get nodes header NAME STATUS ROLES AGE VERSION not shown on pages opened) | see Q39 and Q40 sources |
| df -h, du -sh, free -h, lsblk, vmstat | ok | https://man7.org/linux/man-pages/man1/df.1.html ; https://man7.org/linux/man-pages/man1/free.1.html |
| dnf repolist, dnf history, dnf list, rpm -qa, rpm -q &lt;pkg&gt;, rpm -V &lt;pkg&gt; | ok | https://dnf.readthedocs.io/en/latest/command_ref.html ; https://rpm.org/docs/latest/man/rpm.8 |
| sysctl, ss -tlnp, nmcli | ok | https://man7.org/linux/man-pages/man8/sysctl.8.html ; https://man7.org/linux/man-pages/man8/ss.8.html (opened) ; https://networkmanager.dev/docs/api/latest/nmcli.html (opened) |
| RHACS, RHACM | ok | see Q53 and Q54 sources |
| OpenShift Virtualization | ok | see Q52 sources |
| Developer Hub | ok | see Q56 source |

---

## The "go deeper" pointers (`u`) and their pages

Every URL below appeared in a search result on docs.redhat.com (direct fetches get HTTP 403), dated 2026-12-16. The title is as shown on the page.

| Bank `u` | Real title | URL |
|---|---|---|
| RHEL 9, Building, running and managing containers | Building, running, and managing containers (RHEL 9) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/building_running_and_managing_containers/index |
| RHEL 9, Managing, monitoring and updating the kernel | Managing, monitoring, and updating the kernel (RHEL 9), ch. "Applying patches with kernel live patching" | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/managing_monitoring_and_updating_the_kernel/applying-patches-with-kernel-live-patching_assembly_managing-kernel-command-line-parameters-with-uki |
| Upgrading from RHEL 8 to RHEL 9 | Upgrading from RHEL 8 to RHEL 9 | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/upgrading_from_rhel_8_to_rhel_9/index |
| RHEL 9, Managing systems in the web console | **Managing systems using the RHEL 9 web console** | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/managing_systems_using_the_rhel_9_web_console/index |
| OpenShift, Networking, Routes | **Ingress and load balancing**, "Configuring routes" | https://docs.redhat.com/en/documentation/openshift_container_platform/4.21/html-single/ingress_and_load_balancing/index |
| OpenShift, Building applications, Projects | Building applications, "Working with projects" | https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html-single/building_applications/index |
| RHEL 9, Monitoring and managing system status and performance | Monitoring and managing system status and performance, ch. "Getting started with TuneD" | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/monitoring_and_managing_system_status_and_performance/getting-started-with-tuned_monitoring-and-managing-system-status-and-performance |
| RHEL 9, Configuring basic system settings, chrony | Configuring basic system settings, ch. "Configuring time synchronization" | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/configuring-time-synchronization_configuring-basic-system-settings |
| RHEL 9, Configuring firewalls and packet filters | Configuring firewalls and packet filters | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/configuring_firewalls_and_packet_filters/index |
| Red Hat OpenShift Pipelines | Red Hat OpenShift Pipelines 1.23 | https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/1.23 |
| Red Hat OpenShift GitOps | Red Hat OpenShift GitOps 1.16 | https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/1.16 |
| Red Hat OpenShift Service Mesh | Red Hat OpenShift Service Mesh 3.0, Installing | https://docs.redhat.com/en/documentation/red_hat_openshift_service_mesh/3.0/html/installing/ossm-installing-service-mesh |
| Red Hat OpenShift Serverless | Red Hat OpenShift Serverless, Serving | https://docs.redhat.com/en/documentation/red_hat_openshift_serverless/1.32/html-single/serving/index |
| Red Hat Satellite | Red Hat Satellite 6.18, Overview, concepts, and deployment considerations | https://docs.redhat.com/en/documentation/red_hat_satellite/6.18/html/overview_concepts_and_deployment_considerations/index |
| Red Hat OpenShift Data Foundation | Red Hat OpenShift Data Foundation architecture | https://docs.redhat.com/en/documentation/red_hat_openshift_data_foundation/4.18/html-single/red_hat_openshift_data_foundation_architecture/index |
| RHEL 9, Planning Identity Management | Planning Identity Management (RHEL 9) | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/planning_identity_management/index |
| Red Hat Ansible Automation Platform | Red Hat Ansible Automation Platform 2.6 (docs home); Planning your installation | https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.6 ; https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.6/html/planning_your_installation/index |
| Red Hat OpenShift Dev Spaces | Red Hat OpenShift Dev Spaces 3.27, User guide | https://docs.redhat.com/en/documentation/red_hat_openshift_dev_spaces/3.27/html-single/user_guide/index |
| Red Hat build of Keycloak | Red Hat build of Keycloak 26.4, Migration Guide | https://docs.redhat.com/en/documentation/red_hat_build_of_keycloak/26.4/html-single/migration_guide/index |
| OpenShift CLI (oc) | CLI tools, "OpenShift CLI (oc)" | https://docs.redhat.com/en/documentation/openshift_container_platform/4.17/html-single/cli_tools/index |
| Red Hat Insights | **Red Hat Lightspeed** (formerly Insights), Getting started with Red Hat Lightspeed | https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/html-single/getting_started_with_red_hat_lightspeed/index |
| OpenShift Virtualization | Virtualization, ch. "About" | https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html/virtualization/about |
| Red Hat Advanced Cluster Security for Kubernetes | RHACS, Operating, "Managing security policies" | https://docs.redhat.com/en/documentation/red_hat_advanced_cluster_security_for_kubernetes/4.6/html/operating/managing-security-policies |
| Red Hat Advanced Cluster Management for Kubernetes | RHACM, Governance | https://docs.redhat.com/en/documentation/red_hat_advanced_cluster_management_for_kubernetes/2.8/html-single/governance/index |
| Red Hat Developer Hub | Customizing Red Hat Developer Hub, "About Software Templates" | https://docs.redhat.com/en/documentation/red_hat_developer_hub/1.10/html/customizing_red_hat_developer_hub/about-software-templates_customizing-rhdh |
| Streams for Apache Kafka | Streams for Apache Kafka 3.2 (docs home) | https://docs.redhat.com/en/documentation/streams_for_apache_kafka |
| RHEL 9, Using image mode for RHEL | Using image mode for RHEL to build, deploy, and manage operating systems | https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html-single/using_image_mode_for_rhel_to_build_deploy_and_manage_operating_systems/index |
| Red Hat Quay | Vulnerability reporting with Clair on Red Hat Quay | https://docs.redhat.com/en/documentation/red_hat_quay/3/html-single/vulnerability_reporting_with_clair_on_red_hat_quay/index |

Non-Red Hat `u` pointers (all exist): man skopeo-copy, buildah-build, podman-ps, podman-images (upstream docs, opened); man pwd, getenforce, systemctl, journalctl, df, free (man7.org, opened); man chronyc (chrony-project.org, opened); man tuned-adm (TuneD repo, opened; not on man7.org, which returns 404); man firewall-cmd (firewalld.org, opened); man rpm (rpm.org, opened); man dnf (dnf.readthedocs.io command reference, opened); kubernetes.io ConfigMaps, Secrets, Deployments, Objects in Kubernetes (opened); docs.ansible.com "Protecting sensitive data with Ansible vault", "Using Ansible collections" (search; now under docs.ansible.com/projects/ansible/latest/...); docs.ansible.com ansible-playbook (opened); github.com/ansible/awx (search); centos.org CentOS Stream (opened); docs.fedoraproject.org (bot check; the path is confirmed on centos.org); kubevirt.io, quarkus.io, theforeman.org, okd.io (opened); quay.io Project Quay: https://www.projectquay.io/ (opened).
